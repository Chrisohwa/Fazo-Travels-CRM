import { React, useState, useEffect } from "react";
import { Box, Flex, Text, Button } from "@chakra-ui/react";
import { MdAdd } from "react-icons/md";
import { useGetFinanceByRelationshipOfficer, useGetFinanceLogs } from "../../../services/query/workLog";
import { useDisclosure } from "@chakra-ui/react";
import WorkLogLayout from "../WorkLogLayout";
import Filter from "../../../components/common/Filter";
import { workLogTabs } from "../../../components/common/constants";
import FinanceActivityTable from "../../../components/data/WorkLog/FinanceActivityTable";
import AddFinanceInputActivity from "../../../components/modals/WorkLog/FinanceActivity/AddFinanceInputActivity";
import { applyFilters } from "../../../utils/helpers";
import { getUserIdFromToken } from "../../../utils/jwtEmail";
import { useGetUser } from "../../../services/query/account";

const FinancialActivityLog = () => {
  const [tab, setTab] = useState("");
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const headers = [
    "Staff",
    "Tasked Achieved",
    "Challenges",
    "Reasons",
    "Pending Task",
    "Reports",
    "Reviewd By",
    "Monthly P/L",
    "Reviewed",
    "Status",
    "Actions",
  ];
  const filterColumns = [
    "Staff",
    "Reviewed by",
    "Reviewed",
    "Tasked Achieved",
    "creationDate",
  ];

  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";
  const {
    data: officerData,
    isLoading: officerLoading,
    refetch: officerRefetch,
  } = useGetFinanceByRelationshipOfficer(userId, !isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const { data:allFinance, isLoading:allLoading, refetch: allRefetch } = useGetFinanceLogs(
    pageSize,
    pageNumber,
    tab,
    isSuperAdmin,
    {
      refetchOnWindowFocus: true,
    }
  );

  const mainData = isSuperAdmin ? allFinance : officerData;
  const loading = isSuperAdmin ? allLoading : officerLoading;
  const refetch = isSuperAdmin ? allRefetch : officerRefetch;

  useEffect(() => {
    allRefetch();
    officerRefetch();
  }, []);

  useEffect(() => {
    setPageNumber(1);
  }, [pageSize]);

  useEffect(() => {
    if (!mainData) {
      return;
    }

    const currentPage = pageNumber;
    const itemsPerPage = pageSize;
    const totalItems = mainData?.data?.length;
    const pageCount = totalItems / pageSize;

    setPageCount(pageCount);
    const currentStartRow = (currentPage - 1) * itemsPerPage + 1;
    const currentEndRow = Math.min(currentPage * itemsPerPage, totalItems);

    setStartRow(currentStartRow);
    setEndRow(currentEndRow);
  }, [mainData, pageNumber, pageSize]);

  const fieldMap = {
    Staff: "staffName",
    "Reviewed by": "reviewedByWhom",
    Reviewed: "reviewed",
    "Tasked Achieved": "tasksAchievedForTheDay",
    creationDate: "creationDate",
  };

  useEffect(() => {
    const filtered = applyFilters(mainData?.data, filtArray, fieldMap);
    setFilteredData(filtered);
  }, [filtArray, mainData?.data]);

  return (
    <WorkLogLayout title="Finance Activity">
      <AddFinanceInputActivity
        isOpen={isOpen}
        onClose={onClose}
        refetch={refetch}
      />
      <Flex mt="25px" bg="#F1F8FB" align="center" gap="24px">
        {workLogTabs.map((item, i) => (
          <Text
            key={i}
            textAlign="center"
            fontWeight={700}
            cursor="pointer"
            transition=".3s ease-in-out"
            w="110px"
            _hover={{ color: "#000080" }}
            onClick={() => setTab(item?.value)}
            py="10px"
            fontSize="12px"
            px="16px"
            borderBottom={tab === item?.value ? "2px solid #01ACF0" : "none"}
            color={tab === item?.value ? "#000080" : "#ABABB6"}
          >
            {item?.label}
          </Text>
        ))}
      </Flex>

      <Box mt="35px" border="1px solid #D4D6D8" borderRadius="8px" p="24px">
        <Filter
          title="All"
          noSearch
          alt={
            <Flex align="center" gap="12px">
              <Button
                w="153px"
                fontSize="13px"
                display="flex"
                alignContent="center"
                onClick={onOpen}
                gap="8px"
              >
                New Log
                <MdAdd size="20px" />
              </Button>
            </Flex>
          }
          fieldToCompare={filterColumns}
          filtArray={filtArray}
          setFiltArray={setFiltArray}
        />

        <Box mt="16px">
          <FinanceActivityTable
            data={{ ...mainData, data: filteredData }}
            pageCount={pageCount}
            isLoading={loading}
            headers={headers}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
            startRow={startRow}
            endRow={endRow}
            pageSize={pageSize}
            refetch={refetch}
            setPageSize={setPageSize}
          />
        </Box>
      </Box>
    </WorkLogLayout>
  );
};

export default FinancialActivityLog;

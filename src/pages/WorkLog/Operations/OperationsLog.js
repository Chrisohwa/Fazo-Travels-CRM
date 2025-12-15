import { React, useState, useEffect } from "react";
import {
  Box,
  Flex,
  Text,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from "@chakra-ui/react";
import { MdAdd } from "react-icons/md";
import {
  useGetOperationsByRelationshipOfficer,
  useGetOperationsLogs,
} from "../../../services/query/workLog";
import WorkLogLayout from "../../WorkLog/WorkLogLayout";
import { workLogTabs } from "../../../components/common/constants";
import OperationTable from "../../../components/data/WorkLog/OperationTable";
import Filter from "../../../components/common/Filter";
import { GoChevronRight } from "react-icons/go";
import AddFlight from "../../../components/modals/WorkLog/Operations/AddFlight";
import AddVisa from "../../../components/modals/WorkLog/Operations/AddVisa";
import AddProtocol from "../../../components/modals/WorkLog/Operations/AddProtocol";
import AddAccomodation from "../../../components/modals/WorkLog/Operations/AddAccomodation";
import AddOtherPackages from "../../../components/modals/WorkLog/Operations/AddOtherPackages";
import { applyFilters } from "../../../utils/helpers";
import { getUserIdFromToken } from "../../../utils/jwtEmail";
import { useGetUser } from "../../../services/query/account";

const OperationsLog = () => {
  const [tab, setTab] = useState("");
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [handleOpen, setHandleOpen] = useState(false);
  const [search, setSearch] = useState("");
  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";
  const {
    data: officerData,
    isLoading: officerLoading,
    refetch: officerRefetch,
  } = useGetOperationsByRelationshipOfficer(userId, !isSuperAdmin, {
    refetchOnWindowFocus: true,
  });
  const { data: allOperations, isLoading: allLoading, refetch: allRefetch } = useGetOperationsLogs(
    pageSize,
    pageNumber,
    tab,
    isSuperAdmin,
    {
      refetchOnWindowFocus: true,
    }
  );
  const mainData = isSuperAdmin ? allOperations : officerData;
  const loading = isSuperAdmin ? allLoading : officerLoading;
  const refetch = isSuperAdmin? allRefetch : officerRefetch;

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    officerRefetch();
    allRefetch();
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

  const headers = ["Date", "Service", "Operation Officer", "Status", "Action"];
  const filterColumns = ["Service", "Operation Officer", "creationDate"];

  const fieldMap = {
    services: "Service",
    "Operation Officer": "operationOfficer",
    creationDate: "creationDate",
  };

  useEffect(() => {
    const filtered = applyFilters(mainData?.data, filtArray, fieldMap);
    setFilteredData(filtered);
  }, [filtArray, mainData?.data]);

  return (
    <WorkLogLayout title="Operations">
      <AddFlight
        isOpen={openDrawer === "Flight"}
        onClose={() => setOpenDrawer(false)}
        refetch={refetch}
      />
      <AddVisa
        isOpen={openDrawer === "Visa Services"}
        onClose={() => setOpenDrawer(false)}
        refetch={refetch}
      />
      <AddProtocol
        isOpen={openDrawer === "Protocol Services"}
        onClose={() => setOpenDrawer(false)}
        refetch={refetch}
      />
      <AddAccomodation
        isOpen={openDrawer === "Accommodation"}
        onClose={() => setOpenDrawer(false)}
        refetch={refetch}
      />
      <AddOtherPackages
        isOpen={openDrawer === "Package"}
        onClose={() => setOpenDrawer(false)}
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
          title="All WorkLog"
          noSearch
          alt={
            <Button
              w="153px"
              fontSize="13px"
              display="flex"
              alignContent="center"
              onClick={() => setHandleOpen(!handleOpen)}
              gap="8px"
            >
              New Log
              <MdAdd size="20px" />
              <Flex align="center" fontSize="14px">
                <Menu isOpen={handleOpen} onClose={() => setHandleOpen(false)}>
                  <MenuButton as="div" cursor="pointer" pl="15px" />

                  <MenuList
                    borderRadius="4px"
                    p="10px"
                    border="1px solid #F4F6F8"
                    boxShadow="0px 8px 16px 0px rgba(0, 0, 0, 0.08)"
                    color="#080761"
                    placement="Right"
                    offset={[10, 5]}
                    fontSize="14px"
                  >
                    {[
                      "Flight",
                      "Visa Services",
                      "Protocol Services",
                      "Accommodation",
                      "Package",
                    ].map((item, i) => (
                      <MenuItem
                        key={i}
                        onMouseEnter={() => setHoverIndex(i)}
                        onMouseLeave={() => setHoverIndex(null)}
                        align="center"
                        justifyContent="space-between"
                        onClick={() => setOpenDrawer(item)}
                      >
                        {item} {hoverIndex === i && <GoChevronRight />}
                      </MenuItem>
                    ))}
                  </MenuList>
                </Menu>
              </Flex>
            </Button>
          }
          onChange={handleSearchChange}
          search={search}
          fieldToCompare={filterColumns}
          filtArray={filtArray}
          setFiltArray={setFiltArray}
        />

        <Box mt="16px">
          <OperationTable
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

export default OperationsLog;

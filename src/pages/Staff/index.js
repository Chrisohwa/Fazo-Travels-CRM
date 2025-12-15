import React, { useEffect, useState } from "react";
import { Box, Button, Flex, Text, useDisclosure } from "@chakra-ui/react";
import { staffTabs } from "../../components/common/constants";
import Filter from "../../components/common/Filter";
import { MdAdd } from "react-icons/md";
import StaffTable from "../../components/data/Staff/StaffTable";
import { useGetAllStaffs } from "../../services/query/account";
import AddStaff from "../../components/modals/AddStaff";
import { applyFilters } from "../../utils/helpers";

const index = () => {
  const [tab, setTab] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const { isOpen, onClose, onOpen } = useDisclosure();
  const headers = ["FULL NAME", "ROLE", "STATUS", "DATE JOINED", "ACTIONS"];
  const filterColumns = ["Full Name", "Role", "creationDate"];

  const { data, isLoading, refetch } = useGetAllStaffs(
    pageSize,
    pageNumber,
    tab,
    {
      refetchOnWindowFocus: true,
    }
  );

  useEffect(() => {
    refetch();
  }, []);

  const fieldMap = {
    "Full Name": "name",
    Role: "role",
    "creationDate": "creationDate",
  };

  useEffect(() => {
    const filtered = applyFilters(data?.data, filtArray, fieldMap);
    setFilteredData(filtered);
  }, [filtArray, data?.data]);

  useEffect(() => {
    setPageNumber(1);
  }, [pageSize]);

  useEffect(() => {
    if (!data) {
      return;
    }

    const currentPage = pageNumber;
    const itemsPerPage = pageSize;
    const totalItems = data?.totalCount;
    const pageCount = data?.totalCount / pageSize;

    setPageCount(pageCount);
    const currentStartRow = (currentPage - 1) * itemsPerPage + 1;
    const currentEndRow = Math.min(currentPage * itemsPerPage, totalItems);

    setStartRow(currentStartRow);
    setEndRow(currentEndRow);
  }, [data, pageNumber, pageSize]);

  return (
    <Box>
      <AddStaff isOpen={isOpen} onClose={onClose} refetch={refetch} />
      <Flex bg="#F1F8FB" align="center" gap="24px">
        {staffTabs.map((item, i) => (
          <Text
            key={i}
            textAlign="center"
            fontWeight={700}
            cursor="pointer"
            transition=".3s ease-in-out"
            w="120px"
            _hover={{ color: "#000080" }}
            onClick={() => setTab(item?.value)}
            py="10px"
            fontSize="14px"
            px="16px"
            borderBottom={tab === item?.value ? "2px solid #01ACF0" : "none"}
            color={tab === item?.value ? "#000080" : "#ABABB6"}
          >
            {item?.label}
          </Text>
        ))}
      </Flex>

      <Box mt="44px" border="1px solid #F5F5FF" borderRadius="8px" p="24px">
        <Filter
          title="All Staffs"
          noSearch
          alt={
            <Button
              w="153px"
              fontSize="13px"
              display="flex"
              alignContent="center"
              onClick={onOpen}
              gap="8px"
            >
              Add New Staff
              <MdAdd size="20px" />
            </Button>
          }
          fieldToCompare={filterColumns}
          filtArray={filtArray}
          setFiltArray={setFiltArray}
        />

        <Box mt="16px">
          <StaffTable
            data={{ ...data, data: filteredData }}
            pageCount={pageCount}
            isLoading={isLoading}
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
    </Box>
  );
};

export default index;

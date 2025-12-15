import { React, useState, useEffect } from "react";
import { Box, Flex, Text, Button } from "@chakra-ui/react";
import { MdAdd } from "react-icons/md";
import Filter from "../../components/common/Filter";
import AccountTable from "../../components/data/AccMgt/AccountTable";
import { useGetAccounts } from "../../services/query/acctMgt";
import { useNavigate } from "react-router-dom";
import { PRIVATE_PATHS } from "../../routes/constants";
import { applyFilters } from "../../utils/helpers";

const index = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const navigate = useNavigate();

  const headers = [
    "Date",
    "Streams",
    "Company",
    // "Relationship Officer",
    "Transaction Amount (N)",
    "Amount Remitted",
    "Revenue/Commision",
    "Revenue after Tax",
    "Bank",
    "Operation Officer",
    "actions",
  ];
  const filterColumns = [
    "creationDate",
    "Operation Officer",
    "Company",
    "Bank",
  ];

  const { data, isLoading, refetch } = useGetAccounts(pageSize, pageNumber, {
    refetchOnWindowFocus: true,
  });
  useEffect(() => {
    refetch();
  }, []);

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


    const fieldMap = {
      "Relationship Officer": "relationshipOfficer",
      Company: "company",
      Bank: "bank",
      creationDate: "creationDate",
    };
  
    useEffect(() => {
      const filtered = applyFilters(data?.data, filtArray, fieldMap);
      setFilteredData(filtered);
    }, [filtArray, data?.data]);

  return (
    <Box mt="35px" border="1px solid #D4D6D8" borderRadius="8px" p="24px">
      <Filter
        title="Revenue Tracker"
        noSearch
        alt={
          <Flex align="center" gap="12px">
            <Button
              w="153px"
              fontSize="13px"
              display="flex"
              alignContent="center"
              gap="8px"
              onClick={() => navigate(PRIVATE_PATHS.ACC_MGT_CREATE_ACCOUNT)}
            >
              New
              <MdAdd size="20px" />
            </Button>
          </Flex>
        }
        fieldToCompare={filterColumns}
        filtArray={filtArray}
        setFiltArray={setFiltArray}
      />

      <Box mt="16px">
        <AccountTable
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
  );
};

export default index;

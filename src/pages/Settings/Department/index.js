import React, { useEffect, useState } from "react";
import SettingsLayout from "../../../components/data/Settings/SettingsLayout";
import { useGetDepts } from "../../../services/query/settings";
import { Box, Button, useDisclosure } from "@chakra-ui/react";
import AddDept from "../../../components/modals/AddDept";
import Filter from "../../../components/common/Filter";
import DeptTable from "../../../components/data/Settings/DeptTable";
import { MdAdd } from "react-icons/md";
import { applyFilters } from "../../../utils/helpers";

const index = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const { isOpen, onClose, onOpen } = useDisclosure();
  const headers = [
    "NAME",
    "NO. OF STAFF",
    "LINE MANAGER",
    "DATE CREATED",
    "ACTIONS",
  ];
  const filterColumns = ["Name", "Line manager", "creationDate"];
  const { data, isLoading, refetch } = useGetDepts(pageSize, pageNumber, {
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
    Name: "departmentName",
    "Line manager": "staffName",
    creationDate: "creationDate",
  };

  useEffect(() => {
    const filtered = applyFilters(data?.data, filtArray, fieldMap);
    setFilteredData(filtered);
  }, [filtArray, data?.data]);

  return (
    <SettingsLayout title="Departments">
      <AddDept isOpen={isOpen} onClose={onClose} refetch={refetch} />

      <Box mt="44px" border="1px solid #EFEFFA" borderRadius="8px" p="24px">
        <Filter
          title="All Departments"
          noSearch
          alt={
            <Button
              w="200px"
              fontSize="13px"
              display="flex"
              alignContent="center"
              onClick={onOpen}
              gap="8px"
            >
              Add New Department
              <MdAdd size="20px" />
            </Button>
          }
          fieldToCompare={filterColumns}
          filtArray={filtArray}
          setFiltArray={setFiltArray}
        />

        <Box mt="16px">
          <DeptTable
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
    </SettingsLayout>
  );
};

export default index;

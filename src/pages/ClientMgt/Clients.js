import React, { useEffect, useState } from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import Filter from "../../components/common/Filter";
import { MdAdd } from "react-icons/md";
import ClientLayout from "../../components/data/ClientMgt/ClientLayout";
import { useGetClientByRelationshipOfficer, useGetClients } from "../../services/query/client";
import ClientTable from "../../components/data/ClientMgt/ClientTable";
import { useNavigate } from "react-router-dom";
import { PRIVATE_PATHS } from "../../routes/constants";
import { clientTabs } from "../../components/common/constants";
import { applyFilters } from "../../utils/helpers";
import { getUserIdFromToken } from "../../utils/jwtEmail";
import { useGetUser } from "../../services/query/account";

const Clients = () => {
  const [tab, setTab] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const navigate = useNavigate();
  const headers = ["Name", "Email", "Phone Number", "Status", "Actions"];
  const filterColumns = ["Name", "creationDate"];
  sessionStorage.removeItem("clientName");
  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";

  const {
    data,
    isLoading:loadingRel ,
    refetch: refetchRel,
  } = useGetClientByRelationshipOfficer(userId, !isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const {
    data: allClients,
    isLoading: isClient,
    refetch: refetchClient,
  } = useGetClients(10, 1, tab, isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const mainData = isSuperAdmin ? allClients : data;
  const loading = isSuperAdmin ? isClient : loadingRel;
  const refetch = isSuperAdmin ? refetchClient : refetchRel;

  useEffect(() => {
    refetch();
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
    const totalItems = isSuperAdmin? mainData?.totalCount : data?.data?.length;
    const pageCount = totalItems / pageSize;

    setPageCount(pageCount);
    const currentStartRow = (currentPage - 1) * itemsPerPage + 1;
    const currentEndRow = Math.min(currentPage * itemsPerPage, totalItems);

    setStartRow(currentStartRow);
    setEndRow(currentEndRow);
  }, [mainData, pageNumber, pageSize]);

  const fieldMap = {
    Name: "clientName",
    creationDate: "creationDate",
  };

  useEffect(() => {
    const filtered = applyFilters(mainData?.data, filtArray, fieldMap);
    setFilteredData(filtered);
  }, [filtArray, mainData?.data]);

  return (
    <ClientLayout title="Clients">
      <Flex mt="25px" bg="#F1F8FB" align="center" gap="24px">
        {clientTabs.map((item, i) => (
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
          title="All Clients"
          noSearch
          alt={
            <Button
              w="153px"
              fontSize="13px"
              display="flex"
              alignContent="center"
              onClick={() => navigate(PRIVATE_PATHS.CLIENT_MGT_CREATE_LEAD)}
              gap="8px"
            >
              New Client
              <MdAdd size="20px" />
            </Button>
          }
          fieldToCompare={filterColumns}
          filtArray={filtArray}
          setFiltArray={setFiltArray}
        />
        <Box mt="16px">
          <ClientTable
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
    </ClientLayout>
  );
};

export default Clients;

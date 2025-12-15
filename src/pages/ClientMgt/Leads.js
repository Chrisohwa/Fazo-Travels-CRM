import React, { useEffect, useState } from "react";
import { Box, Button } from "@chakra-ui/react";
import Filter from "../../components/common/Filter";
import { MdAdd } from "react-icons/md";
import ClientLayout from "../../components/data/ClientMgt/ClientLayout";
import LeadTable from "../../components/data/ClientMgt/LeadTable";
import {
  useGetLeadByRelationshipOfficer,
  useGetLeads,
} from "../../services/query/client";
import { useNavigate } from "react-router-dom";
import { PRIVATE_PATHS } from "../../routes/constants";
import { applyFilters } from "../../utils/helpers";
import { getUserIdFromToken } from "../../utils/jwtEmail";
import { useGetRoles } from "../../services/query/settings";
import { useGetUser } from "../../services/query/account";

const Leads = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const navigate = useNavigate();
  const headers = [
    "Date Contacted",
    "Relationship manager",
    "Name of Business",
    "Email Address",
    "Phone Number",
    "Action",
  ];
  const filterColumns = [
    "Name of Business",
    "Relationship manager",
    "creationDate",
  ];
  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";
  const { data, isLoading, refetch } = useGetLeadByRelationshipOfficer(
    userId,
    !isSuperAdmin,
    {
      refetchOnWindowFocus: true,
    }
  );
  
  const {
    data: allLeads,
    isLoading: isLead,
    refetch: refetchLead,
  } = useGetLeads("", pageSize, pageNumber, isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const mainData = isSuperAdmin ? allLeads : data;
  const loading = isSuperAdmin ? isLead : isLoading;

  useEffect(() => {
    if (isSuperAdmin) {
      refetchLead();
    } else {
      refetch();
    }
  }, [userData]);

  useEffect(() => {
    setPageNumber(1);
  }, [pageSize]);

  useEffect(() => {
    if (!mainData) {
      return;
    }

    const currentPage = pageNumber;
    const itemsPerPage = pageSize;
    const totalItems = mainData?.totalCount;
    const pageCount = mainData?.totalCount / pageSize;

    setPageCount(pageCount);
    const currentStartRow = (currentPage - 1) * itemsPerPage + 1;
    const currentEndRow = Math.min(currentPage * itemsPerPage, totalItems);

    setStartRow(currentStartRow);
    setEndRow(currentEndRow);
  }, [mainData, pageNumber, pageSize]);

  const fieldMap = {
    "Name of Business": "clientName",
    "Relationship manager": "relationshipOfficer",
    creationDate: "creationDate",
  };

  useEffect(() => {
    const filtered = applyFilters(mainData?.data, filtArray, fieldMap);
    setFilteredData(filtered);
  }, [filtArray, mainData?.data]);

  return (
    <ClientLayout title="Leads">
      <Box mt="69px" border="1px solid #D4D6D8" borderRadius="8px" p="24px">
        <Filter
          title="All Leads"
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
              New Lead
              <MdAdd size="20px" />
            </Button>
          }
          fieldToCompare={filterColumns}
          filtArray={filtArray}
          setFiltArray={setFiltArray}
        />
        <Box mt="16px">
          <LeadTable
            data={{ ...mainData, mainData: filteredData }}
            pageCount={pageCount}
            isLoading={loading}
            headers={headers}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
            startRow={startRow}
            endRow={endRow}
            pageSize={pageSize}
            refetch={refetch}
            refetchLead={refetchLead}
            setPageSize={setPageSize}
          />
        </Box>
      </Box>
    </ClientLayout>
  );
};

export default Leads;

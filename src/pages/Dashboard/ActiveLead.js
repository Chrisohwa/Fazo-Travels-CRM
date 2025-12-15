import { React, useState, useEffect } from "react";
import { Box, Skeleton, Text } from "@chakra-ui/react";
import ActiveLeadTable from "../../components/data/Dashboard/ActiveLeadTable";
import {
  useGetLeadByRelationshipOfficer,
  useGetLeads,
} from "../../services/query/client";
import { getUserIdFromToken } from "../../utils/jwtEmail";
import { useGetUser } from "../../services/query/account";

const ActiveLead = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [pageCount, setPageCount] = useState(1);
  const headers = ["Customer", "Service", "RM", "Date"];
  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";
  const {
    data,
    isLoading,
    refetch: refetchOfficerLead,
  } = useGetLeadByRelationshipOfficer(userId, !isSuperAdmin, {
    refetchOnWindowFocus: true,
  });
  const officerActiveLeads =
    data?.data.filter((item) => item.status === "Active") || [];

  const {
    data: allActiveLeads,
    isLoading: isLead,
    refetch: refetchLead,
  } = useGetLeads("Active", pageSize, pageNumber, isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const mainData = isSuperAdmin ? allActiveLeads?.data : officerActiveLeads;
  const loading = isSuperAdmin ? isLead : isLoading;
  const refetch = isSuperAdmin ? refetchLead : refetchOfficerLead;

  useEffect(() => {
    refetch();
  }, [pageNumber]);

  useEffect(() => {
    setPageNumber(1);
  }, [pageSize]);

  useEffect(() => {
    if (!mainData) {
      return;
    }

    const currentPage = pageNumber;
    const itemsPerPage = pageSize;
    const totalItems = mainData?.length || 0;
    const pageCount = Math.ceil(totalItems / pageSize);

    setPageCount(pageCount);
    const currentStartRow = (currentPage - 1) * itemsPerPage + 1;
    const currentEndRow = Math.min(currentPage * itemsPerPage, totalItems);

    setStartRow(currentStartRow);
    setEndRow(currentEndRow);
  }, [mainData, pageNumber, pageSize]);
  return loading ? (
    <Skeleton h="full" borderRadius="5px" />
  ) : (
    <Box
      border="1px solid #B3B9C4"
      borderRadius="6px"
      color="#080761"
      h="350px"
      overflow="scroll"
    >
      <Text fontSize="14px" fontWeight={600} mt="10px" ml="10px">
        Active Leads
      </Text>
      <ActiveLeadTable
        data={mainData}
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
  );
};

export default ActiveLead;

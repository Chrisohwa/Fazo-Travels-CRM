import { React, useState, useEffect, useRef } from "react";
import { Box, Flex, Text, Button } from "@chakra-ui/react";
import { MdAdd } from "react-icons/md";
import {
  useGetDigitalByRelationshipOfficer,
  useGetDigitalMarketerLogs,
  useUpdateDigitalMarketerOfficer,
  useUpdateDigitalMarketerStatus,
} from "../../../services/query/workLog";
import { useDisclosure } from "@chakra-ui/react";
import { CiFolderOn } from "react-icons/ci";
import WorkLogLayout from "../WorkLogLayout";
import Filter from "../../../components/common/Filter";
import { workLogTabs } from "../../../components/common/constants";
import DigitalMarketerTable from "../../../components/data/WorkLog/DigitalMarketerTable";
import AddDigitalMarketInputActivity from "../../../components/modals/WorkLog/DigitalMarketer/AddDigitalMarketInputActivity";
import Inactivity from "../../../components/modals/WorkLog/DigitalMarketer/Inactivity";
import ChangeStatusOrAssign from "../../../components/modals/ChangeStatusOrAssign";
import { useGetAllStaffs, useGetUser } from "../../../services/query/account";
import { applyFilters } from "../../../utils/helpers";
import { getUserIdFromToken } from "../../../utils/jwtEmail";

const DigitalMarketerLog = () => {
  const [tab, setTab] = useState("");
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [recentlyAddedLog, setRecentlyAddedLog] = useState(null);
  const [showInactivityModal, setShowInactivityModal] = useState(false);
  const [showPassOnModal, setShowPassOnModal] = useState(false);
  const [pendingLogId, setPendingLogId] = useState(null);
  const timerRef = useRef(null);

  const headers = [
    "Staff",
    "Number Of Posts",
    "Post About",
    "Platform",
    "Calender For TheWeek",
    "Reviewed",
    "Reviewd By",
    "Challenges",
    "Status",
    "Actions",
  ];

  const filterColumns = [
    "staff",
    "platform",
    "reviewed",
    "post about",
    "creationDate",
  ];

  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";
  const {
    data: officerData,
    isLoading: officerLoading,
    refetch: officerRefetch,
  } = useGetDigitalByRelationshipOfficer(userId, !isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const {
    data: allDigital,
    isLoading: allLoading,
    refetch: allRefetch,
  } = useGetDigitalMarketerLogs(pageSize, pageNumber, tab, isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const mainData = isSuperAdmin ? allDigital : officerData;
  const loading = isSuperAdmin ? allLoading : officerLoading;
  const refetch = isSuperAdmin ? allRefetch : officerRefetch;

  const { data: staffs, isLoading: isStaff } = useGetAllStaffs(100, 1, "", {
    refetchOnWindowFocus: true,
  });

  const isLogStillPending = (logId, currentData) => {
    if (!currentData || !logId) return false;
    const log = currentData.find((item) => item.id === logId);
    return log?.status.toLowerCase() === "pending";
  };

  const handleNewLogSuccess = (newLog) => {
    setRecentlyAddedLog(newLog);
    setPendingLogId(newLog.id);

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      refetch()
        .then(({ data: freshData }) => {
          if (isLogStillPending(newLog.id, freshData.data)) {
            setShowInactivityModal(true);
          }
        })
        .catch((error) => {
          console.error("Error refetching logs:", error);
        });
    }, 120000);
  };

  const handleInactivityClose = () => {
    setShowInactivityModal(false);
    setPendingLogId(null);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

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

  useEffect(() => {
    const filtered = applyFilters(mainData?.data, filtArray, fieldMap);
    setFilteredData(filtered);
  }, [filtArray, mainData?.data]);

  const fieldMap = {
    staff: "staffName",
    platform: "onWhatPlatform",
    reviewed: "reviewed",
    "post about": "postWasAbout",
    creationDate: "creationDate",
  };

  return (
    <WorkLogLayout title="Digital Marketer">
      <AddDigitalMarketInputActivity
        isOpen={isOpen}
        onClose={onClose}
        refetch={refetch}
        onSuccess={handleNewLogSuccess}
      />

      <Inactivity
        isOpen={showInactivityModal}
        onClose={handleInactivityClose}
        onPassOn={() => {
          setShowInactivityModal(false);
          setShowPassOnModal(true);
        }}
      />

      <ChangeStatusOrAssign
        isOpen={showPassOnModal}
        onClose={() => {
          setShowPassOnModal(false);
          setRecentlyAddedLog(null);
        }}
        title="Pass On"
        passOnData={staffs?.data || []}
        statusValues={[]}
        operationId={recentlyAddedLog?.id}
        serviceTypeName="digital_marketer"
        assignOfficerMutationHook={useUpdateDigitalMarketerOfficer}
        statusMutationHook={useUpdateDigitalMarketerStatus}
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

              {/* <Flex
                align="center"
                justifyContent="space-between"
                gap="10px"
                fontSize="13px"
                px={{ base: "", md: "16px" }}
                py={{ base: "", md: "10px" }}
                border="1px solid #D4D6D8"
                borderRadius="8px"
                cursor="pointer"
              >
                <Text>View Documents</Text>
                <CiFolderOn size={20} />
              </Flex> */}
            </Flex>
          }
          fieldToCompare={filterColumns}
          filtArray={filtArray}
          setFiltArray={setFiltArray}
        />

        <Box mt="16px">
          <DigitalMarketerTable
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

export default DigitalMarketerLog;

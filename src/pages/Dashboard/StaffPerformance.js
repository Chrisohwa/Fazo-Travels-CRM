import { React, useState, useEffect } from "react";
import { Box, Flex, Skeleton, Spinner, Text } from "@chakra-ui/react";
import { staffPerformanceTabs } from "../../components/common/constants";
import StaffPerformanceTable from "../../components/data/Dashboard/StaffPerformanceTable";
import {
  useGetStaffDailyPerformance,
  useGetStaffMonthlyPerformance,
  useGetStaffWeeklyPerformance,
} from "../../services/query/dashboard";
import { getDateRanges } from "../../utils/helpers";

const StaffPerformance = () => {
  const [tab, setTab] = useState(staffPerformanceTabs[0].value);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Get date ranges (recompute every render if needed)
  const {
    dayStartDate,
    dayEndDate,
    weekStartDate,
    weekEndDate,
    monthStartDate,
    monthEndDate,
  } = getDateRanges();

  const {
    data: dailyData,
    isLoading: dailyLoading,
    refetch: refetchDaily,
  } = useGetStaffDailyPerformance(
    dayStartDate,
    dayEndDate,
    pageSize,
    pageNumber,
    
  );
  const {
    data: weeklyData,
    isLoading: weeklyLoading,
    refetch: refetchWeekly,
  } = useGetStaffWeeklyPerformance(
    weekStartDate,
    weekEndDate,
    pageSize,
    pageNumber,
    
  );

  const {
    data: monthlyData,
    isLoading: monthlyLoading,
    refetch: refetchMonthly,
  } = useGetStaffMonthlyPerformance(
    monthStartDate,
    monthEndDate,
    pageSize,
    pageNumber,
    
  );

  // Derive current data from tab
  let currentData = [];
  if (tab === "weekly") {
    currentData = weeklyData?.data || [];
  } else if (tab === "monthly") {
    currentData = monthlyData?.data || [];
  } else {
    currentData = dailyData?.data || [];
  }

  const sortedData = currentData
    .filter((item) => item.staffName)
    .sort((a, b) => b.completedTasks - a.completedTasks);

  const totalCount = currentData.length;
  const pageCount = Math.ceil(totalCount / pageSize);
  const startRow = (pageNumber - 1) * pageSize + 1;
  const endRow = Math.min(pageNumber * pageSize, totalCount);

  useEffect(() => {
    const refetchStrategies = {
      daily: refetchDaily,
      weekly: refetchWeekly,
      monthly: refetchMonthly,
    };

    refetchStrategies[tab]?.();
  }, [tab, refetchDaily, refetchWeekly, refetchMonthly]);

  useEffect(() => {
    setPageNumber(1);
  }, [pageSize]);

  const isLoading =
    (tab === "daily" && dailyLoading) ||
    (tab === "weekly" && weeklyLoading) ||
    (tab === "monthly" && monthlyLoading);

  const error =
    (tab === "daily" && dailyData?.error) ||
    (tab === "weekly" && weeklyData?.error) ||
    (tab === "monthly" && monthlyData?.error);

  if (error) {
    return (
      <Flex justify="center" align="center" height="350px">
        <Text color="red.500">Error loading data</Text>
      </Flex>
    );
  }

  return isLoading ? (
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
        Staff's Performance Board
      </Text>

      <Flex bg="white" align="center" gap={6} px={4} py={2}>
        {staffPerformanceTabs.map(({ label, value }) => {
          const isActive = tab === value;

          return (
            <Text
              key={value}
              fontWeight="bold"
              fontSize="sm"
              px={2}
              py={2}
              cursor="pointer"
              borderBottom={
                isActive ? "2px solid #01ACF0" : "2px solid transparent"
              }
              color={isActive ? "#000080" : "#888888"}
              transition="color 0.2s, border 0.2s"
              onClick={() => setTab(value)}
              _hover={{ color: "#000080" }}
            >
              {label}
            </Text>
          );
        })}
      </Flex>

      <Box mt="5px">
        <StaffPerformanceTable
          data={sortedData}
          pageCount={pageCount}
          headers={["Staff", "Completed Task"]}
          pageNumber={pageNumber}
          setPageNumber={setPageNumber}
          startRow={startRow}
          endRow={endRow}
          pageSize={pageSize}
          setPageSize={setPageSize}
          isLoading={isLoading}
        />
      </Box>
    </Box>
  );
};

export default StaffPerformance;

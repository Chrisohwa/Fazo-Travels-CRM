import { Flex, Grid, GridItem, Skeleton } from "@chakra-ui/react";
import NumberCard from "../../components/data/Dashboard/NumberCard";
import Donut from "../../components/data/Dashboard/Donut";
import {
  useGetTotalClients,
  useGetTotalTransactionVolumePercentage,
  useGetTotalWorkLog,
  useGetTotalWorkLogStatus,
} from "../../services/query/dashboard";
import { WeekStartDate, WeekEndDate } from "../../utils/helpers";

const AllCards = () => {
  function formatCurrency(value) {
    if (typeof value !== "number") {
      value = Number(value);
    }
    if (isNaN(value)) return "Invalid number";
    if (value >= 10_000_000) {
      return (value / 1_000_000).toFixed(3) + "M";
    } else if (value >= 1_000_000) {
      return (value / 1_000_000).toFixed(3) + "M";
    } else {
      return value.toLocaleString("en-NG");
    }
  }

  const startDate = WeekStartDate();
  const endDate = WeekEndDate();
  const {
    data: totalWorkLogStatus,
    isLoading,
    isFetching,
  } = useGetTotalWorkLogStatus(10, 1, startDate, endDate, {
    refetchOnWindowFocus: true,
  });

  function getCurrentMonthNumber() {
    const today = new Date();
    return today.getMonth() + 1;
  }
  function getCurrentYear() {
    const today = new Date();
    return today.getFullYear();
  }
  const month = getCurrentMonthNumber();
  const year = getCurrentYear();
  const currentMonth = new Date().getMonth() + 1;

  const { data: monthlyWorkLogCounts, isLoading: worklogLoading } =
    useGetTotalWorkLog(month, year);

  const { data: monthlyClients, isLoading: clientsLoading } =
    useGetTotalClients(month, year);

  const { data: monthlyTransactionVolume, isLoading: volumeLoading } =
    useGetTotalTransactionVolumePercentage(month, year, {
      refetchOnWindowFocus: true,
    });

  const getTotalWorkLogForMonth = monthlyWorkLogCounts?.data;
  const totalMonthlyTransactionVolume =
    monthlyTransactionVolume?.data?.totalVolume || 0;

  // const totalMonthlyWorklog = totalWorkLog?.data?.totalCompleted || 0;

  return (
    <Grid
      templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(4, 1fr)" }}
      gap="10px"
      minW={{ base: "full", md: "920px", lg: "full" }}
      w="full"
      overflow="scroll"
      pr="0px"
    >
      <GridItem colSpan={1}>
        {volumeLoading ? (
          <Skeleton h="100px" borderRadius="5px" />
        ) : (
          <NumberCard
            title="Total Revenue"
            totalAmount={`₦${formatCurrency(totalMonthlyTransactionVolume)}`}
            growthPercentage={monthlyTransactionVolume?.data?.percentageChange}
          />
        )}
      </GridItem>
      <GridItem colSpan={1}>
        {clientsLoading ? (
          <Skeleton h="full" borderRadius="5px" />
        ) : (
          <NumberCard
            title="Total Clients"
            totalAmount={monthlyClients?.totalCount || 0}
            growthPercentage={monthlyClients?.data?.activePercentageChange || 0}
          />
        )}
      </GridItem>
      <GridItem colSpan={1}>
        {worklogLoading ? (
          <Skeleton h="full" borderRadius="5px" />
        ) : (
          <NumberCard
            title="Total Worklog"
            totalAmount={getTotalWorkLogForMonth?.totalVolume || 0}
            growthPercentage={getTotalWorkLogForMonth?.percentageChange || 0}
          />
        )}
      </GridItem>
      <GridItem colSpan={1}>
        {isLoading ? (
          <Skeleton h="full" borderRadius="5px" />
        ) : (
          <Flex h="full">
            <Donut allData={totalWorkLogStatus} />
          </Flex>
        )}
      </GridItem>
    </Grid>
  );
};

export default AllCards;

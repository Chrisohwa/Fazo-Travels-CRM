import React, { useState } from "react";
import {
  Box,
  Flex,
  Text,
  VStack,
  SimpleGrid,
  Show,
  Spinner,
  Skeleton,
} from "@chakra-ui/react";
import Chart from "react-apexcharts";
import { dashboardRevenueTabs } from "../../common/constants";
import { WeekStartDate, WeekEndDate } from "../../../utils/helpers";
import {
  useGetWeeklyRevenue,
  useGetMonthlyRevenue,
  useGetYearlyRevenue,
  useGetWeeklyClients,
  useGetMonthlyClients,
  useGetYearlyClients,
  useGetYearlyTransactions,
  useGetWeeklyWorkLogCounts,
  useGetMonthlyWorkLogCounts,
} from "../../../services/query/dashboard";

const RevenueOverviewChart = () => {
  const [tab, setTab] = useState("week");

  function formatCurrency(value) {
    if (typeof value !== "number") {
      value = Number(value);
    }
    if (isNaN(value)) return "Invalid number";
    if (value >= 10_000_000) {
      return (value / 1_000_000).toFixed(1) + "M";
    } else if (value >= 1_000_000) {
      return (value / 1_000_000).toFixed(1) + "M";
    } else {
      return value.toLocaleString("en-NG");
    }
  }
  const startDate = WeekStartDate();
  const endDate = WeekEndDate();
  // Revenue queries
  const { data: weeklyRevenue, isLoading: weeklyRevenueLoading } =
    useGetWeeklyRevenue(10, 1, startDate, endDate);
  const { data: monthlyRevenue, isLoading: monthlyRevenueLoading } =
    useGetMonthlyRevenue(10, 1);
  const { data: yearlyRevenue, isLoading: yearlyRevenueLoading } =
    useGetYearlyRevenue(10, 1);

  // Clients queries
  const { data: weeklyClients, isLoading: weeklyClientsLoading } =
    useGetWeeklyClients(10, 1, startDate, endDate);
  const { data: monthlyClients, isLoading: monthlyClientsLoading } =
    useGetMonthlyClients(10, 1);
  const { data: yearlyClients, isLoading: yearlyClientsLoading } =
    useGetYearlyClients(10, 1);

  // WorkLog queries
  const { data: weeklyWorkLogCounts, isLoading: weeklyWorkLogLoading } =
    useGetWeeklyWorkLogCounts(10, 1, startDate, endDate);
  const { data: monthlyWorkLogCounts, isLoading: monthlyWorkLogLoading } =
    useGetMonthlyWorkLogCounts(10, 1);
  const { data: yearlyTransactions, isLoading: yearlyTransactionsLoading } =
    useGetYearlyTransactions(10, 1);

  const isLoading =
    weeklyRevenueLoading ||
    monthlyRevenueLoading ||
    yearlyRevenueLoading ||
    weeklyClientsLoading ||
    monthlyClientsLoading ||
    yearlyClientsLoading ||
    weeklyWorkLogLoading ||
    monthlyWorkLogLoading ||
    yearlyTransactionsLoading;

  // if (isLoading) {
  //   return (
  //     <Flex justifyContent="center" align="center" h="100vh">
  //       <Spinner size="sm" />
  //     </Flex>
  //   );
  // }

  const weeklyData = weeklyRevenue?.data || [];
  const monthlyData = monthlyRevenue?.data || [];
  const yearlyData = yearlyRevenue?.data || [];

  const weeklyClientsData = weeklyClients?.data || [];
  const monthlyClientsData = monthlyClients?.data || [];
  const yearlyClientsData = yearlyClients?.data || [];

  const weeklyWorkLogData = weeklyWorkLogCounts?.data || [];
  const monthlyWorkLogData = monthlyWorkLogCounts?.data || [];
  const yearlyTransactionsData = yearlyTransactions?.data || [];

  const getTabData = () => {
    const getTotal = (arr, key) => {
      if (!arr || arr.length === 0) return 0;
      return arr.reduce((sum, item) => sum + (item?.[key] || 0), 0);
    };

    switch (tab) {
      case "month":
        return {
          transaction: getTotal(monthlyData, "monthCount"),
          clients: getTotal(monthlyClientsData, "monthCount"),
          workLog: getTotal(monthlyWorkLogData, "monthCount"),
        };
      case "year":
        return {
          transaction: getTotal(yearlyData, "yearCount"),
          clients: getTotal(yearlyClientsData, "yearCount"),
          workLog: getTotal(yearlyTransactionsData, "yearCount"),
        };
      case "week":
      default:
        return {
          transaction: getTotal(weeklyData, "dayCount"),
          clients: getTotal(weeklyClientsData, "dayCount"),
          workLog: getTotal(weeklyWorkLogData, "dayCount"),
        };
    }
  };

  const currentData = getTabData();

  const RevenueOverviewData = [
    { name: "Clients", value: currentData.clients },
    { name: "WorkLogs", value: currentData.workLog },
    {
      name: "Total Transactions ",
      value: formatCurrency(currentData.transaction) ?? 0,
    },
  ];

  const getChartData = () => {
    if (tab === "week") {
      const labels = ["Mon", "Tue", "Wed", "Thu", "Fri"];
      const transactionData = new Array(5).fill(0);
      const clientsData = new Array(5).fill(0);
      const workLogData = new Array(5).fill(0);

      weeklyData.forEach((item) => {
        if (item.dayOfWeek >= 1 && item.dayOfWeek <= 5) {
          transactionData[item.dayOfWeek - 1] = item.dayCount;
        }
      });

      weeklyClientsData.forEach((item) => {
        if (item.dayOfWeek >= 1 && item.dayOfWeek <= 5) {
          clientsData[item.dayOfWeek - 1] = item.dayCount;
        }
      });

      weeklyWorkLogData.forEach((item) => {
        if (item.dayOfWeek >= 1 && item.dayOfWeek <= 5) {
          workLogData[item.dayOfWeek - 1] = item.dayCount;
        }
      });

      return {
        labels,
        series: [
          { name: "Transactions", type: "column", data: transactionData },
          { name: "Clients", type: "line", data: clientsData },
          { name: "WorkLogs", type: "area", data: workLogData },
        ],
      };
    }

    if (tab === "month") {
      const labels = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      const transactionData = new Array(12).fill(0);
      const clientsData = new Array(12).fill(0);
      const workLogData = new Array(12).fill(0);

      monthlyData.forEach((item) => {
        if (item.monthNumber >= 1 && item.monthNumber <= 12) {
          transactionData[item.monthNumber - 1] = item.monthCount;
        }
      });

      monthlyClientsData.forEach((item) => {
        if (item.monthNumber >= 1 && item.monthNumber <= 12) {
          clientsData[item.monthNumber - 1] = item.monthCount;
        }
      });

      monthlyWorkLogData.forEach((item) => {
        if (item.monthNumber >= 1 && item.monthNumber <= 12) {
          workLogData[item.monthNumber - 1] = item.monthCount;
        }
      });

      return {
        labels,
        series: [
          { name: "transactions", type: "column", data: transactionData },
          { name: "Clients", type: "line", data: clientsData },
          { name: "worklogs", type: "area", data: workLogData },
        ],
      };
    }

    if (tab === "year") {
      const labels = yearlyData.map((item) => item.year || "Year");
      const revenueData = yearlyData.map((item) => item.yearCount || 0);
      const clientsData = yearlyClientsData.map((item) => item.yearCount || 0);
      const transactionsData = yearlyTransactionsData.map(
        (item) => item.yearCount || 0
      );

      return {
        labels,
        series: [
          { name: "Revenue", type: "column", data: revenueData },
          { name: "Clients", type: "line", data: clientsData },
          { name: "Transactions", type: "area", data: transactionsData },
        ],
      };
    }

    return { labels: [], series: [] };
  };

  const { labels, series } = getChartData();

  const chartOptions = {
    chart: {
      height: 300,
      type: "line",
      stacked: false,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        columnWidth: "15%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },
    fill: {
      type: ["solid", "none", "gradient"], // bars solid, red line no fill, green line gradient
      opacity: [1, 1, 0.2],
      gradient: {
        shade: "light",
        type: "vertical",
        shadeIntensity: 0.3,
        inverseColors: false,
        opacityFrom: 0.4,
        opacityTo: 0.2,
        stops: [0, 70, 100],
      },
    },
    colors: ["#000000", "#FF4560", "#00E396"], // black bars, red line, green line
    stroke: {
      width: [0, 2, 2],
      dashArray: [0, 5, 0], // red line is dashed
      curve: "smooth",
    }, // Blue, Red, Green
    dataLabels: { enabled: false },
    labels,
    yaxis: [
      {
        title: { text: "Transactions/Clients/Worklogs" },
        labels: { style: { fontSize: "12px" } },
      },
    ],
    legend: {
      position: "top",
      horizontalAlign: "right",
      Show: true,
    },
    grid: {
      strokeDashArray: 0,
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: function (value, { seriesIndex }) {
          return seriesIndex === 2
            ? `${value} transactions`
            : seriesIndex === 0
              ? `${value.toLocaleString()}`
              : value;
        },
      },
    },
  };

  return isLoading ? (
    <Skeleton h="300px" borderRadius="5px" />
  ) : (
    <Box
      py={isLoading ? "0px" : "8px"}
      border="1px solid #B3B9C4"
      borderRadius="6px"
      bg="#ffffff"
      h="443px"
      overflow="scroll"
    >
      <Box>
        <Flex justify="space-between" align="center" px="12px">
          <Text fontSize="16px" fontWeight={600}>
            Business Overview
          </Text>
          <Flex gap={2}>
            {dashboardRevenueTabs.map((item) => (
              <Text
                key={item.value}
                color="#ffffff"
                cursor="pointer"
                borderRadius="4px"
                transition=".3s ease-in-out"
                _hover={{ bg: "#01ACF0" }}
                onClick={() => setTab(item.value)}
                fontSize="14px"
                fontWeight={500}
                p="5px 14px"
                bg={tab === item.value ? "#01ACF0" : "#444444"}
              >
                {item.label}
              </Text>
            ))}
          </Flex>
        </Flex>

        <Chart
          options={chartOptions}
          series={series}
          type="line"
          height={300}
        />

        <SimpleGrid
          columns={[1, null, 3]}
          spacing={4}
          textAlign="center"
          borderTop="1px solid black"
          w="full"
          color="#444444"
        >
          {RevenueOverviewData.map((item, index) => (
            <VStack key={index} pt="10px">
              <Text fontSize="16" fontWeight={600} color="#444444">
                {/* {index === 2 ? "₦" : ""} */}
                {item.value}
              </Text>
              <Text fontSize="14px" fontWeight={400} color="#828690">
                {item.name}
              </Text>
            </VStack>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default RevenueOverviewChart;

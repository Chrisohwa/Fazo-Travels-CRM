import React from "react";
import { Box, Flex, Text, VStack, HStack, Spinner, Skeleton } from "@chakra-ui/react";
import ReactApexChart from "react-apexcharts";


const Donut = ({allData}) => {
  const totalCompleted = allData?.data?.totalCompleted || 0;
  const totalPending = allData?.data?.totalPending || 0;
  const totalIncomplete = allData?.data?.totalIncomplete || 0;

  const valueData = [totalCompleted, totalPending, totalIncomplete];

  const getTotal = (arr) => arr.reduce((sum, value) => sum + value, 0);

  const getPercentages = () => {
    const total = getTotal(valueData);
    if (total === 0) return [0, 0, 0];
    return valueData.map((value) =>
      parseFloat(((value / total) * 100).toFixed(2))
    );
  };

  const data = getPercentages();

  const options = {
    chart: {
      type: "donut",
    },
    labels: ["Completed", "Pending", "Incomplete"],
    colors: ["#34C759", "#FFC300", "#00008B"],
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "75%",
          labels: {
            show: true,
            fontSize: "12px",
            fontWeight: 500,
            color: "#888",
            offsetY: -30,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "18px",
              fontWeight: 600,
              color: "#000",
              formatter: (val) => Math.ceil(val) + "%",
              offsetY: 5,
            },
            total: {
              show: true,
              label: "Total",
              fontSize: "10px",
              color: "#888",
              formatter: () => getTotal(valueData),
              offsetY: -100,
              style: {
                fontSize: "10px",
                fontWeight: "bold",
                colors: "#000",
              },
            },
          },
        },
      },
    },
  };

  // if (isLoading || isFetching) {
  //   return (
  //     <Flex justify="center" align="center" h="100%">
  //       <Spinner size="sm" />
  //     </Flex>
  //   );
  // }

  return ( 
        <Flex
          border="1px solid #B3B9C4"
          borderRadius="6px"
          align="center"
          justify="space-between"
          p="1px 5px"
          w="full"
          height="full"
        >
          <Box width="100px">
            <ReactApexChart
              options={options}
              series={data}
              type="donut"
              height={100}
            />
          </Box>
          <VStack align="start" spacing="5px">
            <Text fontWeight="600" fontSize="8px">
              Weekly Worklog Status
            </Text>
            <HStack>
              <Box w="10px" h="10px" bg="#34C759" borderRadius="sm" />
              <Text fontSize="10px">Completed</Text>
            </HStack>
            <HStack>
              <Box w="10px" h="10px" bg="#FFC300" borderRadius="sm" />
              <Text fontSize="10px">Pending</Text>
            </HStack>
            <HStack>
              <Box w="10px" h="10px" bg="#00008B" borderRadius="sm" />
              <Text fontSize="10px">Incomplete</Text>
            </HStack>
          </VStack>
        </Flex>
  );
};

export default Donut;

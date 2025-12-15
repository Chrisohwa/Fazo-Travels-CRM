import React, { useEffect } from "react";
import {
  Box,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Text,
  Skeleton,
  Image,
} from "@chakra-ui/react";
import {
  useGetFinanceLog,
  useGetFinanceLogs,
} from "../../../../services/query/workLog";
import { useBreakpointValue } from "@chakra-ui/react";


export const Layout = ({ label, value, isLoading }) => {
  return isLoading ? (
    <Skeleton h="80px" borderRadius="5px" />
  ) : (
    <Flex gap="10px" flexDir="column">
      <Text color="#646668" fontSize="15px">
        {label}
      </Text>
      <Text
        color="#091E42"
        fontSize="17px"
        fontWeight={600}
        border="1px solid #C3C6D1"
        borderRadius="8px"
        h="48px"
        px="15px"
        pt="10px"
      >
        {value}
      </Text>
    </Flex>
  );
};

const ViewFinancialActivityLog = ({ isOpen, isTrue, onClose, id, title }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { data, isLoading, refetch } = useGetFinanceLog(id, isTrue, {
    refetchOnWindowFocus: true,
  });

  const {
    data: getFinance,
    isLoading: isFinance,
    refetch: refetchFinance,
  } = useGetFinanceLogs(10, 1, "", {
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (isTrue) {
      refetch();
    }
  }, [isTrue]);

  function formatCustomDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();

    const isToday =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();

    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" });
    const weekday = date.toLocaleString("en-US", { weekday: "long" });

    return `${day} ${month} .${isToday ? " Today ." : ""} ${weekday}`;
  }

  return (
    <Drawer
      autoFocus={false}
      isOpen={isOpen}
      placement={isMobile ? "bottom" : "right"}
      size="md"
      onClose={onClose}
    >
      <DrawerOverlay />
      <DrawerContent
        borderTopLeftRadius={isMobile ? "" : "16px"}
        borderBottomLeftRadius={isMobile ? "" : "16px"}
      >
        <DrawerBody
          overflowY="scroll"
          borderRadius="16px"
          sx={{
            fontSize: "10px",
            fontFamily: "Open Sans",
          }}
        >
          <Box
            color="#444648"
            fontSize="10px"
            fontWeight={600}
            mb="30px"
            display={title === "View" ? "block" : "none"}
          >
            <Box
              fontSize="18px"
              color="#090C02"
              my={{ base: "0px", md: "20px" }}
              borderBottom="1px solid #E4E6E8"
            >
              <Text py="5px">Input Activity</Text>
            </Box>
            <Flex flexDir="column" gap="16px">
              <Layout
                isLoading={isLoading}
                label="Staff"
                value={data?.data?.staffName || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Tasked Achieved"
                value={data?.data?.tasksAchievedForTheDay || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Challenges"
                value={data?.data?.challengesEncountered || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Reasons"
                value={data?.data?.reasonsForChallenges || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Pending Task"
                value={data?.data?.tasksYetToBeAchieved || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Reports"
                value={data?.data?.reportsOnChargesCreated || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Reviewd By"
                value={data?.data?.reviewedByWhom || "N/A"}
              />

              <Layout
                isLoading={isLoading}
                label="Monthly P/L"
                value={data?.data?.monthlyPLCreated || "N/A"}
              />

              <Layout
                isLoading={isLoading}
                label="Review"
                value={data?.data?.reviewed || "N/A"}
              />
            </Flex>
          </Box>

          <Box
            color="#444648"
            fontSize="10px"
            fontWeight={600}
            mb="30px"
            display={title === "Activities" ? "block" : "none"}
          >
            <Box
              fontSize="18px"
              color="#090C02"
              mt={{ base: "0px", md: "20px" }}
              borderBottom="1px solid #E4E6E8"
            >
              <Text>Activities</Text>
            </Box>

            {getFinance?.data?.map((item, index) => (
              <Flex
                key={index}
                flexDir="column"
                gap="10px"
                color="#444648"
                w="90%"
                pl="20px"
                borderBottom="1px solid #E4E6E8"
              >
                <Text
                  fontSize="20px"
                  fontWeight={600}
                  display={index === 0 ? "block" : "none"}
                >
                  {formatCustomDate(item.creationDate)}
                </Text>

                <Box px="15px" mt={index === 0 ? "0px" : "25px"}>
                  <Text fontSize="14px" fontWeight="600" color="#000080">
                    {`${item.staffName} input financial activity`}
                  </Text>
                  <Text color="#646668" fontSize="14px" fontWeight={400}>
                    {formatCustomDate(item.creationDate)}
                  </Text>
                </Box>
                {index === getFinance?.data?.length - 1 && (
                  <Flex w="full" justifyContent="flex-end">
                    <Flex
                      justifyContent="center"
                      align="center"
                      gap="5px"
                      cursor="pointer"
                    >
                      <Image
                        src="/assets/search.png"
                        style={{ width: "16px", height: "16px" }}
                      />
                      <Text color="#646668" fontSize="12px" fontWeight={400}>
                        Source
                      </Text>
                    </Flex>
                  </Flex>
                )}
              </Flex>
            ))}
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default ViewFinancialActivityLog;

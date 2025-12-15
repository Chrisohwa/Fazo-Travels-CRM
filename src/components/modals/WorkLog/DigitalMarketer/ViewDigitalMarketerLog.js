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
import { useGetDigitalMarketerLog, useGetDigitalMarketerLogs } from "../../../../services/query/workLog";
import { useBreakpointValue } from "@chakra-ui/react";


const statusValue = (status) =>
  ({
    1: "pending",
    2: "completed",
  })[status] || "unknown";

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

const ViewDigitalMarketerLog = ({ isOpen, onClose, isTrue, id, title }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  
  const {
    data: getMarketer,
    isLoading: isMarketer,
    refetch: refetchMarketer,
  } = useGetDigitalMarketerLog(id, isTrue, {
    refetchOnWindowFocus: true,
  });

  const {
    data,
    isLoading,
    refetch,
  } = useGetDigitalMarketerLogs(10, 1, "", {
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
                isLoading={isMarketer}
                label="Staff"
                value={getMarketer?.data?.staffName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isMarketer}
                label="Number of Posts"
                value={getMarketer?.data?.numberOfPostsPerDay || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isMarketer}
                label="Post About"
                value={getMarketer?.data?.postWasAbout || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isMarketer}
                label="Platform"
                value={getMarketer?.data?.onWhatPlatform || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isMarketer}
                label="Calender for the week"
                value={getMarketer?.data?.calendarForWeekCreated || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isMarketer}
                label="Reviwed"
                value={getMarketer?.data?.reviewed || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isMarketer}
                label="Reviewd By"
                value={getMarketer?.data?.reviewedByWhom || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isMarketer}
                label="Challenges"
                value={getMarketer?.data?.challengesEncountered || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isMarketer}
                label="Status"
                value={getMarketer?.data?.status || "N/A"}
                isDisabled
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

            {data?.data?.map((item, index) => (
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
                    {`${item.staffName} input  activity`}
                  </Text>
                  <Text color="#646668" fontSize="14px" fontWeight={400}>
                    {formatCustomDate(item.creationDate)}
                  </Text>
                </Box>
                {index === data?.data?.length - 1 && (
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

export default ViewDigitalMarketerLog;

import React, { useState } from "react";
import { Box, Flex, Text, Icon, Divider, Skeleton } from "@chakra-ui/react";
import { IoMdCheckmark } from "react-icons/io";
import { CiWarning } from "react-icons/ci";
import { FiEdit3 } from "react-icons/fi";
import { useGetNotifications } from "../../services/query/dashboard";

const getStatusProps = (message) => {
  if (message.toLowerCase().includes("schedule")) {
    return { label: "scheduled", icon: CiWarning, color: "orange.400" };
  }
  if (message.toLowerCase().includes("create")) {
    return { label: "created", icon: CiWarning, color: "orange.400" };
  }
  if (message.toLowerCase().includes("approve")) {
    return { label: "Approved", icon: IoMdCheckmark, color: "green.400" };
  }
  return { label: "", icon: "", color: "#fffff" };
};

const Notifications = () => {
  const { data: allNotifications, isLoading: loadingNotifications } =
    useGetNotifications("10", "1", {
      refetchOnWindowFocus: true,
    });

  const [showAll, setShowAll] = useState(false);

  // Get either first 5 or all notifications
  const displayedNotifications = showAll
    ? allNotifications?.data || []
    : (allNotifications?.data || []).slice(0, 4);

  return  loadingNotifications ? (
    <Skeleton borderRadius="5px" h="full" />
  ) : (
    <Box
      border="1px solid #B3B9C4"
      borderRadius="6px"
      color="#242424"
      p="16px"
      h="443px"
      overflow="scroll"
    >
      <Flex
        fontSize="14px"
        fontWeight="600"
        align="center"
        justifyContent="space-between"
        px="5px"
        pt="10px"
        pb="15px"
      >
        <Text>Notifications</Text>
        {allNotifications?.data?.length > 4 && (
          <Text
            fontSize="13px"
            cursor="pointer"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "View Less" : "View All"}
          </Text>
        )}
      </Flex>

      {displayedNotifications?.map((notification, index) => {
        const isLast = index === displayedNotifications.length - 1;
        const { label, icon, color } = getStatusProps(notification.message);

        return (
          <Box key={index} w="full">
            <Flex gap="10px" px="5px" py="12px" align="start" flexDir="column">
              <Box w="full">
                <Flex
                  align="center"
                  display={icon || label ? "flex" : "none"}
                  gap="5px"
                >
                  <Icon as={icon} color={color} mt="4px" boxSize={5} />
                  <Text fontSize="13px" fontWeight="600" color={color}>
                    {`${notification?.userName} `}
                  </Text>
                </Flex>
                <Flex align="unset" justifyContent="center" ml="0px" w="full">
                  <Flex align="center" gap="5px" w="full">
                    <Box
                      w="14px"
                      h="14px"
                      bg="#1E1E1E"
                      border="1px solid #444444"
                      borderRadius="4px"
                    ></Box>

                    <Text
                      fontSize="12px"
                      color="#242424"
                      fontWeight={400}
                      mt="2px"
                      maxW={{ base: "", md: "250px" }}
                    >
                      {notification?.title}
                    </Text>
                  </Flex>

                  {/* <Flex
                    bg="#0D99FF1A"
                    h="20px"
                    w="20px"
                    borderRadius="6px"
                    align="center"
                    justifyContent="center"
                    mr="10px"
                  >
                    <FiEdit3 color="#0D99FF" size={13} />
                  </Flex> */}
                </Flex>
              </Box>

              <Flex>
                <Text fontSize="12px" color="gray.500" mt="-10px" ml="0px">
                  {notification.message}
                </Text>
              </Flex>
            </Flex>
            {!isLast && <Divider borderColor="#444444" />}
          </Box>
        );
      })}
    </Box>
  );
};

export default Notifications;

import React, { useEffect } from "react";
import {
  Box,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Text,
  Image,
} from "@chakra-ui/react";
import { useBreakpointValue } from "@chakra-ui/react";

const ViewSalesActivities = ({ isOpen, isTrue, onClose, id }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { day: "2-digit", month: "short", weekday: "long" };
    const formattedParts = date.toLocaleDateString("en-GB", options).split(",");

    const today = new Date();
    const isToday =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();

    const dayMonth = formattedParts[0];
    const weekday = formattedParts[1] ? formattedParts[1].trim() : "";

    return `${dayMonth} . ${isToday ? "Today" : ""}${weekday ? `. ${weekday}` : ""}`;
  };

  const data = [
    {
      isOpen: true,
      isTrue: false,
      id: 1,
      titleDate: "2025-03-28",
      staffName: "John Doe",
      activity: "inputed daily activity",
    },
    {
      isOpen: false,
      isTrue: true,
      id: 2,
      titleDate: "2025-03-23",
      staffName: "Jane Smith",
      activity: "changed corporate to Individual",
    },
  ];

  //   const { data, isLoading, refetch } = useGetWorkLogActivities(id, isTrue, {
  //     refetchOnWindowFocus: true,
  //   });

  useEffect(() => {
    if (isTrue) {
      refetch();
    }
  }, [isTrue]);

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
          <Box color="#444648" fontSize="10px" fontWeight={600} mb="30px">
            <Box
              fontSize="18px"
              color="#090C02"
              mt={{ base: "0px", md: "20px" }}
              borderBottom="1px solid #E4E6E8"
            >
              <Text>Activities</Text>
            </Box>

            {data.map((item, index) => (
              <Flex
                key={id}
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
                  {formatDate(new Date())}
                </Text>

                <Box px="15px" mt={index === 0 ? "0px" : "25px"}>
                  <Text fontSize="14px" fontWeight="600" color="#000080">
                    {`${item.staffName} ${item.activity}`}
                  </Text>
                  <Text color="#646668" fontSize="14px" fontWeight={400}>
                    {formatDate(item.titleDate)}
                  </Text>
                </Box>
                {index === data.length - 1 && (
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

export default ViewSalesActivities;

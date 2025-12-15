import React, { useEffect } from "react";
import {
  Box,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Skeleton,
  Text,
  Image,
} from "@chakra-ui/react";
import { useBreakpointValue } from "@chakra-ui/react";

export const Layout = ({ label, value, isLoading }) => {
    
  return isLoading ? (
    <Skeleton h="30px" borderRadius="5px" />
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

const ViewFlight = () => {
    const isMobile = useBreakpointValue({ base: true, md: false });
  const { data, isLoading, refetch } = useGetFlightLog(id, isTrue, {
    refetchOnWindowFocus: true,
  });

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
                label="Client Name"
                value={data?.data?.clientName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary Name"
                value={data?.data?.beneficiary || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary Phone Number"
                value={data?.data?.beneficiaryPhoneNumber || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Date"
                value={data?.data?.date}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Service"
                value={data?.data?.service || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Airline"
                value={data?.data?.airline || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Route"
                value={data?.data?.route || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Travel Date"
                value={data?.data?.travelDate || "N/A"}
                isDisabled
              />

              {data?.data?.reminderDate ? (
                <Layout
                  isLoading={isLoading}
                  label="Reminder Date"
                  value={formatDate(data?.data?.reminderDate)}
                />
              ) : (
                ""
              )}
              <Layout
                isLoading={isLoading}
                label="Return Date"
                value={formatDate(data?.data?.returnDate) || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Booking Reference"
                value={data?.data?.bookingReference || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Cost"
                value={
                  `₦ ${Number(data?.data?.cost)?.toLocaleString()}` || "N/A"
                }
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Amount"
                value={
                  `₦ ${Number(data?.data?.amount)?.toLocaleString()}` || "N/A"
                }
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Business"
                value={data?.data?.business || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Margin"
                value={data?.data?.margin || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Invoice"
                value={data?.data?.invoice || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Remark"
                value={data?.data?.remark || "N/A"}
                isDisabled
              />
            </Flex>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default ViewFlight;

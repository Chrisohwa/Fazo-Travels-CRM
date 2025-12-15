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
} from "@chakra-ui/react";
import { useGetFlight } from "../../../services/query/client";
import { formatDate } from "../../../utils/helpers";

export const Layout = ({ label, value, isLoading }) => {
  return isLoading ? (
    <Skeleton h="30px" borderRadius="5px" />
  ) : (
    <Flex align="center" gap="10px">
      <Text color="#646668" fontSize="15px">
        {label}:
      </Text>
      <Text color="#091E42" fontSize="17px" fontWeight={600}>
        {value}
      </Text>
    </Flex>
  );
};

const ViewFlight = ({ isOpen, isTrue, onClose, id }) => {
  const { data, isLoading, refetch } = useGetFlight(id, isTrue, {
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
      placement="right"
      size={["sm", "sm", "sm", "sm"]}
      onClose={onClose}
    >
      <DrawerOverlay />
      <DrawerContent borderTopLeftRadius="16px" borderBottomLeftRadius="16px">
        <DrawerBody
          overflowY="scroll"
          borderRadius="16px"
          sx={{
            fontSize: "10px",
            fontFamily: "Open Sans",
          }}
        >
          <Box color="#444648" fontSize="10px" fontWeight={600}>
            <Box
              fontSize="18px"
              color="#090C02"
              my={{ base: "0px", md: "20px" }}
              borderBottom="1px solid #E4E6E8"
            >
              <Text py="5px">Flight Service Details</Text>
            </Box>
            <Flex flexDir="column" gap="16px">
              <Layout
                isLoading={isLoading}
                label="Airline"
                value={data?.data?.airline || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Flight Number"
                value={data?.data?.flightNumber || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary"
                value={data?.data?.beneficiary || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Route"
                value={data?.data?.route || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Client Email"
                value={data?.data?.clientEmail || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Client Phone Number"
                value={data?.data?.clientPhoneNumber || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Travel Date"
                value={formatDate(data?.data?.travelDate) || "N/A"}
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
                label="Cost"
                value={
                  `₦ ${Number(data?.data?.cost)?.toLocaleString()}` || "N/A"
                }
              />
              <Layout
                isLoading={isLoading}
                label="Amount"
                value={
                  `₦ ${Number(data?.data?.amount)?.toLocaleString()}` || "N/A"
                }
              />
              <Layout
                isLoading={isLoading}
                label="Business"
                value={data?.data?.business || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Margin"
                value={
                  `₦ ${Number(data?.data?.margin)?.toLocaleString()}` || "N/A"
                }
              />
              <Layout
                isLoading={isLoading}
                label="SVC"
                value={
                  `₦ ${Number(data?.data?.svc)?.toLocaleString()}` || "N/A"
                }
              />
              <Layout
                isLoading={isLoading}
                label="Invoice Status"
                value={data?.data?.invoiceStatus || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Remarks"
                value={data?.data?.remarks || "N/A"}
              />
            </Flex>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default ViewFlight;

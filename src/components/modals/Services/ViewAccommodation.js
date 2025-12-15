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
import { useGetAccommodation } from "../../../services/query/client";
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

const ViewAccommodation = ({ isOpen, onClose, isTrue, id }) => {
  const { data, isLoading, refetch } = useGetAccommodation(id, isTrue, {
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
              <Text py="5px">Accommodation Service Details</Text>
            </Box>
            <Flex flexDir="column" gap="16px">
              <Layout
                isLoading={isLoading}
                label="Intended Country of Destination"
                value={data?.data?.intendedCountryOfDestination || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Check-In Date"
                value={formatDate(data?.data?.checkInDate) || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Check-Out Date"
                value={formatDate(data?.data?.checkOutDate) || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Budget"
                value={
                  `₦ ${Number(data?.data?.budget)?.toLocaleString()}` || "N/A"
                }
              />
              <Layout
                isLoading={isLoading}
                label="Number of Occupants"
                value={
                  `${Number(data?.data?.numberOfOccupants)?.toLocaleString()}` || "N/A"
                }
              />
            </Flex>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default ViewAccommodation;

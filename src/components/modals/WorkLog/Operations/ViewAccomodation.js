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

const ViewAccomodation = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { data, isLoading, refetch } = useGetAccomodationLog(id, isTrue, {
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
                label="Accomodation"
                value={
                  data?.data?.accomodation === 1
                    ? "Individual"
                    : "Group" || "N/A"
                }
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Number of Occupants"
                value={data?.data?.numberOfOccupants || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary Name"
                value={data?.data?.beneficiaryName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Phone Number"
                value={data?.data?.phoneNumber || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Email"
                value={data?.data?.email || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Intended Country of Destination"
                value={data?.data?.intendedCountryOfDestination || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Intended City and State"
                value={data?.data?.intendedCityAndState || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Check-In Date?"
                value={data?.data?.checkInDate || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Check-Out Date?"
                value={data?.data?.checkOutDate || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Budget"
                value={
                  `₦ ${Number(data?.data?.budget)?.toLocaleString()}` || "N/A"
                }
                isDisabled
              />
            </Flex>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default ViewAccomodation;

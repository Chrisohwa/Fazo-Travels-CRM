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
import { useGetPackage } from "../../../services/query/client";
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

const ViewPackage = ({ isOpen, onClose, isTrue, id }) => {
  const { data, isLoading, refetch } = useGetPackage(id, isTrue, {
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
              <Text py="5px">Package Service Details</Text>
            </Box>
            <Flex flexDir="column" gap="16px">
              <Layout
                isLoading={isLoading}
                label="Social Media Contact"
                value={data?.data?.socialMediaContact || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Required Service"
                value={data?.data?.requiredService || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Duration of Service"
                value={formatDate(data?.data?.durationOfService) || "N/A"}
              />
            </Flex>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default ViewPackage;

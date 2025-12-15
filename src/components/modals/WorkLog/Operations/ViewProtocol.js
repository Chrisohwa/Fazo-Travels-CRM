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
import { VscFilePdf } from "react-icons/vsc";
import { BsDownload } from "react-icons/bs";
import { RiMore2Line } from "react-icons/ri";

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

export const ViewDownloadLayout = ({ heading, sub }) => {
  return (
    <Flex
      flexDir="column"
      fontSize="16px"
      fontWeight={600}
      color="#091E42"
      gap="20px"
      mt="20px"
    >
      <Text>{heading}</Text>
      <Flex align="center" justifyContent="space-between" gap="15px">
        <Flex
          align="center"
          justifyContent="space-between"
          color="#42526D"
          fontSize="14px"
          fontWeight={400}
          gap="15px"
        >
          <VscFilePdf />
          <Text>{sub}</Text>
        </Flex>
        <Flex
          align="center"
          justifyContent="space-between"
          color="#42526D"
          fontSize="14px"
          fontWeight={400}
          gap="15px"
        >
          <BsDownload />
          <Text>Download</Text>
          <RiMore2Line />
        </Flex>
      </Flex>
    </Flex>
  );
};

const ViewProtocol = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { data, isLoading, refetch } = useGetProtocolLog(id, isTrue, {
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
                value={data?.data?.beneficiaryName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary Phone Number"
                value={data?.data?.beneficiaryNumber || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="email"
                value={data?.data?.email || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Destination"
                value={data?.data?.destination}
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
                label="Date of Flight"
                value={data?.data?.dateOfFlight || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Time of Flight"
                value={data?.data?.turnaroundTime || "N/A"}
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

              <Flex flexDir="column" gap="15px">
                <ViewDownloadLayout heading="Protocol Attachment" sub="Visa" />
              </Flex>
            </Flex>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default ViewProtocol;

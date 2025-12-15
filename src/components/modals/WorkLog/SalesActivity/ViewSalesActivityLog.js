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
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from "@chakra-ui/react";
import {
  useGetSalesLog,
  useGetSalesLogs,
} from "../../../../services/query/workLog";
import { useBreakpointValue } from "@chakra-ui/react";
import { VscFilePdf } from "react-icons/vsc";
import { BsDownload } from "react-icons/bs";
import { RiMore2Line } from "react-icons/ri";
import { useDisclosure } from "@chakra-ui/react";
import { TiEyeOutline } from "react-icons/ti";
import { downloadDocument, viewDocument } from "../../../../utils/helpers";

export const ViewLayout = ({ label, value, isLoading }) => {
  return isLoading ? (
    <Skeleton h="60px" borderRadius="5px" />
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

export const Layout = ({ heading, sub, url, fileName, isLoading }) => {
  const { isOpen, onClose, onOpen } = useDisclosure();
  const openOption = (dat) => {
    if (dat.includes("View")) {
      viewDocument(url);
    } else if (dat.includes("Download")) {
      // downloadDocument(url, fileName);
    }
  };
  return isLoading ? (
    <Skeleton h="50px" borderRadius="5px" />
  ) : (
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
          cursor="pointer"
        >
          {/* <BsDownload />
          <Text>Download</Text> */}
          <TiEyeOutline size={24} />
          <Text onClick={() => viewDocument(url)}>view</Text>
          <Menu>
            <MenuButton as={Box} cursor="pointer">
              <RiMore2Line />
            </MenuButton>
            <MenuList
              borderRadius="4px"
              p="10px"
              border="1px solid #F4F6F8"
              boxShadow="0px 8px 16px 0px rgba(0, 0, 0, 0.08)"
            >
              {["View", "Download"].map((dat, index) => (
                <MenuItem
                  key={index}
                  gap="12px"
                  borderRadius="2px"
                  mb="8px"
                  p="6px 8px"
                  _hover={{ bg: "#F4F6F8" }}
                  align="center"
                  fontWeight="500"
                  onClick={() => openOption(dat)}
                >
                  {dat}
                </MenuItem>
              ))}
            </MenuList>
          </Menu>
        </Flex>
      </Flex>
    </Flex>
  );
};

const ViewSalesActivityLog = ({ isOpen, isTrue, onClose, id, title }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const {
    data: getSales,
    isLoading: isSalesLoading,
    refetch: salesRefetch,
  } = useGetSalesLog(id, isTrue, {
    refetchOnWindowFocus: true,
  });

  const { data, isLoading, refetch } = useGetSalesLogs(10, 1, "", {
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (isTrue) {
      refetch();
    }
  }, [isTrue, refetch]);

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
      <DrawerContent borderRadius={isMobile ? "0" : "16px"}>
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
              <ViewLayout
                isLoading={isSalesLoading}
                label="Staff"
                value={getSales?.data?.staffName || "N/A"}
              />
              <ViewLayout
                isLoading={isSalesLoading}
                label="Product"
                value={getSales?.data?.product || "N/A"}
              />
              <ViewLayout
                isLoading={isSalesLoading}
                label="Source"
                value={getSales?.data?.source || "N/A"}
              />
              <ViewLayout
                isLoading={isSalesLoading}
                label="Strategy Adopted"
                value={getSales?.data?.strategyAdopted || "N/A"}
              />
              <ViewLayout
                isLoading={isSalesLoading}
                label="Company/Individual"
                value={getSales?.data?.companyIndividual || "N/A"}
              />
              <ViewLayout
                isLoading={isSalesLoading}
                label="Onboarding Status"
                value={getSales?.data?.onboardingStatus || "N/A"}
              />
              <ViewLayout
                isLoading={isSalesLoading}
                label="Capacity"
                value={getSales?.data?.capacity || "N/A"}
              />
              <ViewLayout
                isLoading={isSalesLoading}
                label="Variance"
                value={getSales?.data?.variance || "N/A"}
              />
              <ViewLayout
                isLoading={isSalesLoading}
                label="Reason for Variance?"
                value={getSales?.data?.reason || "N/A"}
              />
              <ViewLayout
                isLoading={isSalesLoading}
                label="Discussed"
                value={getSales?.data?.discussed || "N/A"}
              />

              <Flex flexDir="column" gap="15px">
                <Layout
                  heading="Proof of Payment"
                  sub="Proof of Payment"
                  url={getSales?.data?.proofOfPaymentUrl}
                  fileName="Proof of Payment"
                  isLoading={isSalesLoading}
                />
                <Layout
                  heading="Payment Invoice/Contract"
                  sub="Payment Invoice/Contract"
                  url={getSales?.data?.paymentInvoiceUrl}
                  fileName="Payment Invoice"
                  isLoading={isSalesLoading}
                />
              </Flex>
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
                  {formatCustomDate(new Date())}
                </Text>

                <Box px="15px" mt={index === 0 ? "0px" : "25px"}>
                  <Text fontSize="14px" fontWeight="600" color="#000080">
                    {`${item.staffName} input ${item.product} activity`}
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

export default ViewSalesActivityLog;

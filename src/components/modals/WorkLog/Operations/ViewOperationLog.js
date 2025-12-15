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
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { useGetOperationsLogs } from "../../../../services/query/workLog";
import {
  useGetAccommodationLog,
  useGetFlightLog,
  useGetProtocolLog,
  useGetPackageLog,
  useGetVisaLog,
} from "../../../../services/query/workLog";
import { useBreakpointValue } from "@chakra-ui/react";
import { VscFilePdf } from "react-icons/vsc";
import { BsDownload } from "react-icons/bs";
import { TiEyeOutline } from "react-icons/ti";
import { RiMore2Line } from "react-icons/ri";
import {
  convertTime,
  convertToTime,
  downloadDocument,
  formatTime,
  formatToShortDate,
  viewDocument,
} from "../../../../utils/helpers";

const servicesValue = (service) => {
  const services = {
    1: "flight",
    2: "other packages",
    3: "protocol",
    4: "visa",
    5: "accommodation",
  };
  return services[service] || "no service";
};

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

export const Layout = ({ label, value, isLoading }) => {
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

export const ViewDownloadLayout = ({
  heading,
  sub,
  url,
  fileName,
  isLoading,
}) => {
  const openOption = (dat) => {
    if (dat.includes("View")) {
      viewDocument(url);
    } else if (dat.includes("Download")) {
      // downloadDocument(url, fileName);
    }
  };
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
          cursor="pointer"
        >
          <TiEyeOutline size={24} />
          {/* <BsDownload /> */}
          {/* <Text>Download</Text> */}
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

const ViewOperationLog = ({ isOpen, isTrue, onClose, id, title }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const {
    data,
    isLoading: activityLoading,
    refetch,
  } = useGetOperationsLogs("100", "1", "");

  const {
    data: accomData,
    isLoading: accomIsLoading,
    refetch: accomRefetch,
  } = useGetAccommodationLog(id, isTrue, {
    refetchOnWindowFocus: true,
    enabled: title === "Accommodation",
  });

  const {
    data: protData,
    isLoading: protIsLoading,
    refetch: protRefetch,
  } = useGetProtocolLog(id, isTrue, {
    refetchOnWindowFocus: true,
    enabled: title === "Protocol",
  });

  const {
    data: visaData,
    isLoading: visaIsLoading,
    refetch: visaRefetch,
  } = useGetVisaLog(id, isTrue, {
    refetchOnWindowFocus: true,
    enabled: title === "Visa",
  });

  const {
    data: packageData,
    isLoading: packageIsLoading,
    refetch: packageRefetch,
  } = useGetPackageLog(id, isTrue, {
    refetchOnWindowFocus: true,
    enabled: title === "Package",
  });

  const {
    data: flightData,
    isLoading: flightIsLoading,
    refetch: flightRefetch,
  } = useGetFlightLog(id, isTrue, {
    refetchOnWindowFocus: true,
    enabled: title === "Flight",
  });
  const isLoading =
    flightIsLoading ||
    packageIsLoading ||
    visaIsLoading ||
    protIsLoading ||
    accomIsLoading;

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
          {/* --------------flight------------ */}

          <Box
            color="#444648"
            fontSize="10px"
            fontWeight={600}
            mb="30px"
            display={title === "Flight" ? "block" : "none"}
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
                value={flightData?.data?.clientName || "N/A"}
                isDisabled
              />
              {/* <Layout
                isLoading={isLoading}
                label="Beneficiary Name"
                value={flightData?.data?.beneficiaryName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary Phone Number"
                value={flightData?.data?.beneficiaryNumber || "N/A"}
                isDisabled
              /> */}
              {/* <Layout
                isLoading={isLoading}
                label="Date"
                value={flightData?.data?.date}
                isDisabled
              /> */}
              {/* <Layout
                isLoading={isLoading}
                label="Service"
                value={flightData?.data?.service || "N/A"}
                isDisabled
              /> */}
              <Layout
                isLoading={isLoading}
                label="Airline"
                value={flightData?.data?.airline || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Route"
                value={flightData?.data?.route || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Travel Date"
                value={formatToShortDate(flightData?.data?.travelDate) || "N/A"}
                isDisabled
              />

              {data?.data?.reminderDate ? (
                <Layout
                  isLoading={isLoading}
                  label="Reminder Date"
                  value={formatToShortDate(flightData?.data?.reminderDate)}
                />
              ) : (
                ""
              )}
              <Layout
                isLoading={isLoading}
                label="Return Date"
                value={formatToShortDate(flightData?.data?.returnDate) || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Booking Reference"
                value={flightData?.data?.bookingReference || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Cost"
                value={
                  `₦ ${Number(flightData?.data?.cost)?.toLocaleString()}` ||
                  "N/A"
                }
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Amount"
                value={
                  `₦ ${Number(flightData?.data?.amount)?.toLocaleString()}` ||
                  "N/A"
                }
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Business"
                value={flightData?.data?.business || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Margin"
                value={flightData?.data?.margin || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Invoice"
                value={flightData?.data?.invoiceStatus || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Remark"
                value={flightData?.data?.remarks || "N/A"}
                isDisabled
              />
            </Flex>
          </Box>

          {/* ---------------accomodation-------------- */}
          <Box
            color="#444648"
            fontSize="10px"
            fontWeight={600}
            mb="30px"
            display={title === "Accommodation" ? "block" : "none"}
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
                value={accomData?.data?.clientName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Accomodation"
                value={
                  accomData?.data?.accomodation === 1
                    ? "Individual"
                    : "Group" || "N/A"
                }
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Number of Occupants"
                value={accomData?.data?.numberOfOccupants || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary Name"
                value={accomData?.data?.beneficiaryName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Phone Number"
                value={accomData?.data?.beneficiaryPhoneNumber || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Email"
                value={accomData?.data?.email || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Intended Country of Destination"
                value={accomData?.data?.intendedCountryOfDestination || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Intended City and State"
                value={accomData?.data?.intendedCityAndState || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Check-In Date?"
                value={formatToShortDate(accomData?.data?.checkInDate) || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Check-Out Date?"
                value={
                  formatToShortDate(accomData?.data?.checkOutDate) || "N/A"
                }
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Budget"
                value={
                  `₦ ${Number(accomData?.data?.budget)?.toLocaleString()}` ||
                  "N/A"
                }
                isDisabled
              />
            </Flex>
          </Box>

          {/* ------------------protocol------------------- */}
          <Box
            color="#444648"
            fontSize="10px"
            fontWeight={600}
            mb="30px"
            display={title === "Protocol" ? "block" : "none"}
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
                value={protData?.data?.clientName || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Beneficiary Name"
                value={protData?.data?.beneficiaryName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary Phone Number"
                value={protData?.data?.beneficiaryPhoneNumber || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="email"
                value={protData?.data?.email || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Destination"
                value={protData?.data?.destination}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Airline"
                value={protData?.data?.airline || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Date of Flight"
                value={formatToShortDate(protData?.data?.dateOfFlight) || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Time of Flight"
                value={convertToTime(protData?.data?.timeOfFlight) || "N/A"}
                isDisabled
              />

              {protData?.data?.reminderDate ? (
                <Layout
                  isLoading={isLoading}
                  label="Reminder Date"
                  value={formatToShortDate(protData?.data?.reminderDate)}
                />
              ) : (
                ""
              )}

              <Flex flexDir="column" gap="15px">
                <ViewDownloadLayout
                  heading="Protocol Attachment"
                  sub="Visa"
                  url={protData?.data?.documentAttachmentUrl}
                />
              </Flex>
            </Flex>
          </Box>

          {/* -----------------------Visa---------------------------- */}

          <Box
            color="#444648"
            fontSize="10px"
            fontWeight={600}
            mb="30px"
            display={title === "Visa" ? "block" : "none"}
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
                label="Staff Name"
                value={visaData?.data?.operationOfficer || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Client Name"
                value={visaData?.data?.clientName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Source"
                value={visaData?.data?.source || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary Name"
                value={visaData?.data?.beneficiaryName || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Beneficiary Phone Number"
                value={visaData?.data?.beneficiaryNumber || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Intended Country of Destination"
                value={visaData?.data?.intendedCountryOfDestination}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Intended Duration of Stay"
                value={visaData?.data?.intendedDurationOfStay || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Purpose of Traveling"
                value={visaData?.data?.purposeOfTraveling || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Turnaround Time"
                value={visaData?.data?.turnaroundTime || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Employment Status"
                value={visaData?.data?.employmentStatus || "N/A"}
                isDisabled
              />

              <Layout
                isLoading={isLoading}
                label="Prior Travel Experience"
                value={visaData?.data?.priorTravelExperience || "N/A"}
              />
              <Layout
                isLoading={isLoading}
                label="Status of Execution (Stage)"
                value={visaData?.data?.statusOfExecution || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Have You Previously Been Denied"
                value={visaData?.data?.haveYouPreviouslyBeenDenied || "N/A"}
                isDisabled
              />

              <Flex flexDir="column" gap="15px">
                <ViewDownloadLayout
                  heading="Visa Attachment"
                  sub="Invoice"
                  url={visaData?.data?.invoiceAttachmentUrl}
                  fileName="invoice Attachment"
                />
              </Flex>
            </Flex>
          </Box>

          {/* -----------------------------OtherPackage-------------------------------- */}
          <Box
            color="#444648"
            fontSize="10px"
            fontWeight={600}
            mb="30px"
            display={title === "Package" ? "block" : "none"}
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
                value={packageData?.data?.clientName || "N/A"}
                isDisabled
              />
              {/* <Layout
                isLoading={isLoading}
                label="Beneficiary Name"
                value={packageData?.data?.beneficiaryName || "N/A"}
                isDisabled
              /> */}
              <Layout
                isLoading={isLoading}
                label="Beneficiary Phone Number"
                value={packageData?.data?.beneficiaryPhoneNumber || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Email"
                value={packageData?.data?.email}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Social Media Contact"
                value={packageData?.data?.socialMediaContact || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Required Service"
                value={packageData?.data?.requiredService || "N/A"}
                isDisabled
              />
              <Layout
                isLoading={isLoading}
                label="Duration of Service"
                value={
                  formatToShortDate(packageData?.data?.durationOfService) ||
                  "N/A"
                }
                isDisabled
              />
            </Flex>
          </Box>

          {/* --------------------------------activities--------------------------------------- */}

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
                    {`${item.operationOfficer} input  ${servicesValue(item.service)} activity`}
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

export default ViewOperationLog;

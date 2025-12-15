import React, { useEffect } from "react";
import { Box, Flex, Image, Skeleton, Text } from "@chakra-ui/react";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import WorkLogLayout from "../WorkLogLayout";
import { useDisclosure } from "@chakra-ui/react";
import { useGetDigitalByRelationshipOfficer, useGetDigitalMarketerLogs } from "../../../services/query/workLog";
import AddDigitalMarketInputActivity from "../../../components/modals/WorkLog/DigitalMarketer/AddDigitalMarketInputActivity";
import { PRIVATE_PATHS } from "../../../routes/constants";
import { getUserIdFromToken } from "../../../utils/jwtEmail";
import { useGetUser } from "../../../services/query/account";

const index = () => {
  const navigate = useNavigate();
  const { isOpen, onClose, onOpen } = useDisclosure();

  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";
  const {
    data: officerData,
    isLoading: officerLoading,
    refetch: officerRefetch,
  } = useGetDigitalByRelationshipOfficer(userId, !isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const {
    data: allDigital,
    isLoading: allLoading,
    refetch: allRefetch,
  } = useGetDigitalMarketerLogs(10,1, "", isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const mainData = isSuperAdmin ? allDigital : officerData;
  const loading = isSuperAdmin ? allLoading : officerLoading;
  const refetch = isSuperAdmin? allRefetch : officerRefetch;

  // const { data, isLoading, refetch } = useGetDigitalMarketerLogs("10", "1", "");

  useEffect(() => {
    if (mainData?.data?.length) {
      navigate(PRIVATE_PATHS.DIGITAL_MARKETER_LOG);
    }
  }, [mainData]);

  return (
    <WorkLogLayout title="Digital Marketer">
      <AddDigitalMarketInputActivity
        isOpen={isOpen}
        onClose={onClose}
        refetch={refetch}
      />
      <Flex justifyContent="center" align="center" h="70vh" w="full">
        <Skeleton isLoaded={!loading} borderRadius="8px">
          <Box
            border="1px solid #F5F5FF"
            w={{ base: "full", md: "unset" }}
            borderRadius="8px"
            p="20px"
          >
            <Text color="#444648" fontWeight={600} fontSize="15px">
              Input Activity
            </Text>

            <Flex
              my="24px"
              border="1px solid #E4E6E8"
              cursor="pointer"
              w={{ base: "100%", md: "422px" }}
              borderRadius="8px"
              p="13px"
              align="center"
              justifyContent="space-between"
              onClick={() => {
                onOpen();
              }}
            >
              <Flex align="center" gap="12px">
                <Flex
                  bg="#F4F6F8"
                  borderRadius="4px"
                  justifyContent="center"
                  align="center"
                  h="40px"
                  w="40px"
                >
                  <Image src="/assets/lead-info.png" w="24px" h="24px" />
                </Flex>

                <Box>
                  <Text color="#242628" fontWeight={600}>
                    Input Activity for the Day
                  </Text>
                  <Text color="#848688" fontSize="12px">
                    Fill complete form
                  </Text>
                </Box>
              </Flex>

              <IoIosArrowForward />
            </Flex>

            <Flex
              border="1px solid #E4E6E8"
              cursor="pointer"
              w={{ base: "100%", md: "422px" }}
              borderRadius="8px"
              p="13px"
              align="center"
              justifyContent="space-between"
            >
              <Flex align="center" gap="12px">
                <Flex
                  bg="#F4F6F8"
                  borderRadius="4px"
                  justifyContent="center"
                  align="center"
                  h="40px"
                  w="40px"
                >
                  <Image src="/assets/note.png" w="24px" h="24px" />
                </Flex>

                <Box>
                  <Text color="#242628" fontWeight={600}>
                    Add Documents
                  </Text>
                  <Text color="#848688" fontSize="12px">
                    Add documents such as, ID, international passport, travel
                    documents and receipts.
                  </Text>
                </Box>
              </Flex>

              <IoIosArrowForward />
            </Flex>
          </Box>
        </Skeleton>
      </Flex>
    </WorkLogLayout>
  );
};

export default index;

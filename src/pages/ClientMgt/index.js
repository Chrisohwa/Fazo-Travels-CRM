import React, { useEffect } from "react";
import { Box, Flex, Image, Skeleton, Text } from "@chakra-ui/react";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { PRIVATE_PATHS } from "../../routes/constants";
import {
  useGetLeadByRelationshipOfficer,
  useGetLeads,
} from "../../services/query/client";
import { getUserIdFromToken } from "../../utils/jwtEmail";
import { useGetUser } from "../../services/query/account";

const index = () => {
  const navigate = useNavigate();

  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";

  const { data, isLoading, refetch } = useGetLeadByRelationshipOfficer(
    userId,
    !isSuperAdmin,
    {
      refetchOnWindowFocus: true,
    }
  );

  const {
    data: allLeads,
    isLoading: isLead,
    refetch: refetchLead,
  } = useGetLeads("", 10, 1, isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const mainData = isSuperAdmin ? allLeads : data;
  const loading = isSuperAdmin ? isLead : isLoading;

  useEffect(() => {
    if (mainData?.data?.length) {
      navigate(PRIVATE_PATHS.CLIENT_MGT_LEADS);
    }
  }, [mainData]);

  return (
    <Flex justifyContent="center" align="center" h="70vh" w="full">
      <Skeleton isLoaded={!loading} borderRadius="8px">
        <Box
          border="1px solid #F5F5FF"
          w={{ base: "full", md: "unset" }}
          borderRadius="8px"
          p="20px"
        >
          <Text color="#444648" fontWeight={600} fontSize="15px">
            Lead Tracker
          </Text>

          <Flex
            my="24px"
            border="1px solid #E4E6E8"
            cursor="pointer"
            onClick={() => navigate(PRIVATE_PATHS.CLIENT_MGT_CREATE_LEAD)}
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
                <Image src="/assets/lead-info.png" w="24px" h="24px" />
              </Flex>

              <Box>
                <Text color="#242628" fontWeight={600}>
                  Lead Information
                </Text>
                <Text color="#848688" fontSize="12px">
                  Personal Information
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
                  Notes
                </Text>
                <Text color="#848688" fontSize="12px">
                  Enter notes
                </Text>
              </Box>
            </Flex>

            <IoIosArrowForward />
          </Flex>
        </Box>
      </Skeleton>
    </Flex>
  );
};

export default index;

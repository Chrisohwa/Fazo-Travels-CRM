import { React, useState, useEffect } from "react";
import {
  Box,
  Flex,
  Text,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Skeleton,
  Spinner,
} from "@chakra-ui/react";
import WorkLogLayout from "./WorkLogLayout";
import { GoChevronRight, GoStack } from "react-icons/go";
import AddFlight from "../../components/modals/WorkLog/Operations/AddFlight";
import AddVisa from "../../components/modals/WorkLog/Operations/AddVisa";
import AddAccomodation from "../../components/modals/WorkLog/Operations/AddAccomodation";
import { PRIVATE_PATHS } from "../../routes/constants";
import { useNavigate } from "react-router-dom";
import { useGetOperationsByRelationshipOfficer, useGetOperationsLogs } from "../../services/query/workLog";
import AddProtocol from "../../components/modals/WorkLog/Operations/AddProtocol";
import AddOtherPackages from "../../components/modals/WorkLog/Operations/AddOtherPackages";
import { getUserIdFromToken } from "../../utils/jwtEmail";
import { useGetUser } from "../../services/query/account";

const Index = () => {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [handleOpen, setHandleOpen] = useState(false);

  const navigate = useNavigate();

    const userId = getUserIdFromToken();
    const { data: userData } = useGetUser(userId);
    const isSuperAdmin = userData?.data?.role === "SuperAdmin";
    const {
      data: officerData,
      isLoading: officerLoading,
      refetch: officerRefetch,
    } = useGetOperationsByRelationshipOfficer(userId, !isSuperAdmin, {
      refetchOnWindowFocus: true,
    });
  
  
    const { data: allOperations, isLoading: allLoading, refetch: allRefetch } = useGetOperationsLogs(
      10,
      1,
      "",
      isSuperAdmin,
      {
        refetchOnWindowFocus: true,
      }
    );
  
    const mainData = isSuperAdmin ? allOperations : officerData;
    const loading = isSuperAdmin ? allLoading : officerLoading;
    const refetch = isSuperAdmin? allRefetch : officerRefetch;

  // const { data, isLoading, refetch } = useGetOperationsLogs("10", "1", "");

  useEffect(() => {
    if (mainData?.data?.length > 0) {
      navigate(PRIVATE_PATHS.OPERATIONS_LOG);
    }
  }, [mainData]);

  return (
    <Box>
      <Skeleton isLoaded={!loading} borderRadius="8px">
        <AddFlight
          isOpen={openDrawer === "Flight"}
          onClose={() => setOpenDrawer(false)}
          refetch={refetch}
        />
        <AddVisa
          isOpen={openDrawer === "Visa Services"}
          onClose={() => setOpenDrawer(false)}
          refetch={refetch}
        />
        <AddProtocol
          isOpen={openDrawer === "Protocol Services"}
          onClose={() => setOpenDrawer(false)}
          refetch={refetch}
        />
        <AddAccomodation
          isOpen={openDrawer === "Accommodation"}
          onClose={() => setOpenDrawer(false)}
          refetch={refetch}
        />
        <AddOtherPackages
          isOpen={openDrawer === "Package"}
          onClose={() => setOpenDrawer(false)}
          refetch={refetch}
        />

        <WorkLogLayout title="Operations">
          <Flex justifyContent="center" align="center" h="70vh" w="full">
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
                onClick={() => setHandleOpen(!handleOpen)}
                w={{ base: "100%", md: "380px" }}
                borderRadius="8px"
                p="13px"
                align="center"
                justifyContent="space-between"
              >
                <Flex
                  align="center"
                  justifyContent="center"
                  flexDir="column"
                  gap="12px"
                  w={{ base: "100%", md: "380px" }}
                >
                  <Flex
                    w="40px"
                    h="40px"
                    bg="#F4F6F8"
                    align="center"
                    justifyContent="center"
                  >
                    <GoStack size={24} />
                  </Flex>

                  <Flex align="center" justifyContent="space-between" w="full">
                    <Box>
                      <Text color="#242628" fontWeight={600}>
                        Input Activity for the Day
                      </Text>
                      <Text color="#848688" fontSize="12px">
                        Fill complete form
                      </Text>
                    </Box>

                    <GoChevronRight />
                  </Flex>
                </Flex>

                <Flex align="center" fontSize="14px">
                  <Menu
                    isOpen={handleOpen}
                    onClose={() => setHandleOpen(false)}
                  >
                    <MenuButton as="div" cursor="pointer" pl="15px" />

                    <MenuList
                      borderRadius="4px"
                      p="10px"
                      border="1px solid #F4F6F8"
                      boxShadow="0px 8px 16px 0px rgba(0, 0, 0, 0.08)"
                      color="#080761"
                      placement="Right"
                      offset={[10, 5]}
                      fontSize="14px"
                    >
                      {[
                        "Flight",
                        "Visa Services",
                        "Protocol Services",
                        "Accommodation",
                        "Package",
                      ].map((item, i) => (
                        <MenuItem
                          key={i}
                          onMouseEnter={() => setHoverIndex(i)}
                          onMouseLeave={() => setHoverIndex(null)}
                          align="center"
                          justifyContent="space-between"
                          onClick={() => setOpenDrawer(item)}
                        >
                          {item} {hoverIndex === i && <GoChevronRight />}
                        </MenuItem>
                      ))}
                    </MenuList>
                  </Menu>
                </Flex>
              </Flex>
            </Box>
          </Flex>
        </WorkLogLayout>
      </Skeleton>
    </Box>
  );
};

export default Index;

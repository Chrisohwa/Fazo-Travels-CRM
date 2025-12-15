import React, { useEffect, useState } from "react";

import TableLoader from "../../../components/loaders/TableLoader";
import { Box, Flex, Switch, Text } from "@chakra-ui/react";
import SettingsLayout from "../../../components/data/Settings/SettingsLayout";
import { MdAdd, MdEdit, MdDelete } from "react-icons/md";
import { useDisclosure } from "@chakra-ui/react";
import { PRIVATE_PATHS } from "../../../routes/constants";
import { useNavigate } from "react-router-dom";
import useCustomToast from "../../../utils/notifications";
import {
  useDeleteRole,
  useGetPermissions,
  useGetRoles,
} from "../../../services/query/settings";
import { formatPermissionName } from "../../../utils/helpers";
import DeleteModal from "../../../components/modals/DeleteModal";

const index = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("");
  const [page, setPage] = useState(1);
  const [roles, setRoles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState("");
  const { onClose, onOpen, isOpen } = useDisclosure();
  const {
    data: rolesData,
    isLoading: isRolesLoading,
    refetch,
  } = useGetRoles(10, page, {
    refetchOnWindowFocus: true,
  });

  const { data: permissionsData, isLoading: isPermissionsLoading } =
    useGetPermissions({
      refetchOnWindowFocus: true,
    });

  useEffect(() => {
    refetch();
  }, []);

  useEffect(() => {
    if (rolesData) {
      setRoles(rolesData?.data);
      if (rolesData?.data?.length > 0) {
        setTab(rolesData?.data[0]?.name);
        setCurrentIndex(rolesData?.data[0]?.id);
      }
    }
  }, [rolesData]);

  useEffect(() => {
    setPage(1);
  }, []);

  const selectedRole = roles?.find((role) => role?.name === tab);
  const selectedRolePermissionIds = new Set(
    selectedRole?.permissions?.map((permission) => permission)
  );

  function formatModuleName(moduleName) {
    return moduleName
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/^./, (char) => char.toUpperCase())
      .trim();
  }

  const permissionsDatas = permissionsData?.data ?? [];

  const groupedPermissions = permissionsDatas?.reduce((acc, permission) => {
    const { module } = permission;
    const formattedModule = formatModuleName(module);
    if (!acc[formattedModule]) {
      acc[formattedModule] = [];
    }
    acc[formattedModule].push(permission);
    return acc;
  }, {});

  Object.keys(groupedPermissions)?.forEach((module) => {
    groupedPermissions[module]?.sort((a, b) => a?.name?.localeCompare(b?.name));
  });
  const { errorToast, successToast } = useCustomToast();
  const { mutate: delRole, isLoading: isDeleting } = useDeleteRole({
    onSuccess: (res) => {
      successToast(res?.message);
      refetch();
      onClose();
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });
  const handleSubmit = () => {
    if (!selectedRole?.id) {
      errorToast("No role selected for deletion.");
      return;
    }
    delRole(selectedRole.id);
  };

  return (
    <SettingsLayout title="System Roles">
      <DeleteModal
        isOpen={isOpen}
        onClose={onClose}
        title={`delete Role`}
        subTitle={`Are you sure you want to Delete this Role`}
        handleSubmit={handleSubmit}
        isLoading={isDeleting}
      />

      <Box mt={{ base: "25px", md: "50px" }}>
        {isPermissionsLoading || isRolesLoading ? (
          <TableLoader />
        ) : (
          <>
            <Flex
              align="center"
              justifyContent="flex-end"
              mt="-20px"
              mx={{base:"0px", md:"55px"}}
              py="10px"
            >
              <Flex
                color="#000080"
                align="center"
                fontSize="12px"
                fontWeight={600}
                ml="20px"
                gap={1}
                cursor="pointer"
                onClick={() => navigate(PRIVATE_PATHS.ADD_ROLES)}
              >
                <MdAdd color="#000080" />
                <Text>Create Role</Text>
              </Flex>
            </Flex>

            <Flex
              bg="#F1F8FB"
              align="center"
              justifyContent="space-between"
              pr={{ base: "", md: "50px" }}
            >
              <Flex>
                {roles.map((role) => (
                  <Text
                    key={role.id}
                    textAlign="center"
                    fontWeight={700}
                    cursor="pointer"
                    transition=".3s ease-in-out"
                    w="110px"
                    _hover={{ color: "#000080" }}
                    onClick={() => {
                      setTab(role?.name);
                      setCurrentIndex(role?.id);
                    }}
                    py="8px"
                    fontSize="12px"
                    px="10px"
                    borderBottom={
                      tab === role?.name ? "2px solid #01ACF0" : "none"
                    }
                    color={tab === role?.name ? "#000080" : "#ABABB6"}
                  >
                    {role?.name}
                  </Text>
                ))}
              </Flex>

              {tab !== "SuperAdmin" && (
                <Flex align="center" justifyContent="space-between" gap="20px">
                  <Flex
                    color="#000080"
                    align="center"
                    fontSize="12px"
                    fontWeight={600}
                    gap={1}
                    cursor="pointer"
                    onClick={() =>
                      navigate(`/settings/system-roles/${currentIndex}`)
                    }
                  >
                    <MdEdit color="#000080" />
                    <Text>Edit Role</Text>
                  </Flex>

                  <Flex
                    align="center"
                    justifyContent="center"
                    gap="3px"
                    color="#F90505"
                    onClick={onOpen}
                    cursor="pointer"
                  >
                    <Text fontWeight={600} fontSize="11px" cursor="pointer">
                      Delete Role
                    </Text>
                    <MdDelete cursor="pointer" />
                  </Flex>
                </Flex>
              )}
            </Flex>

            <Box mt="20px">
              {groupedPermissions &&
                Object.entries(groupedPermissions)
                  ?.filter(([, perms]) =>
                    perms?.some((perm) =>
                      selectedRolePermissionIds.has(perm?.name)
                    )
                  )
                  ?.map(([module, perms], i) => (
                    <Box key={i} mb="20px">
                      <Flex
                        align="center"
                        justifyContent="space-between"
                        pr="50px"
                      >
                        <Text
                          color="#000"
                          textTransform="capitalize"
                          fontWeight={700}
                          fontSize="14px"
                        >
                          {module?.toLowerCase().replace(/_/g, " ")}
                        </Text>
                      </Flex>
                      <Box mt="20px">
                        {perms
                          ?.filter((perm) =>
                            selectedRolePermissionIds.has(perm?.name)
                          )
                          ?.map((perm, j) => (
                            <Box
                              key={j}
                              pb="20px"
                              borderBottom="1px solid #D4D6D8"
                              _last={{ borderBottom: "none" }}
                              mb="20px"
                            >
                              <Flex
                                align="center"
                                justifyContent="space-between"
                                w={{ base: "100%", md: "50%" }}
                              >
                                <Flex
                                  align="center"
                                  gap="10px"
                                  color="#444648"
                                  fontSize="12px"
                                >
                                  <Text>{j + 1}</Text>
                                  <Text fontSize="12px">
                                    {formatPermissionName(perm?.name)}
                                  </Text>
                                </Flex>
                                <Flex align="center" gap="8px">
                                  <Switch
                                    size="sm"
                                    isChecked={selectedRolePermissionIds.has(
                                      perm?.name
                                    )}
                                  />

                                  <Text color="#444648" fontSize="12px">
                                    {selectedRolePermissionIds.has(perm?.name)
                                      ? "Yes"
                                      : "No"}
                                  </Text>
                                </Flex>
                              </Flex>
                            </Box>
                          ))}
                      </Box>
                    </Box>
                  ))}
            </Box>
          </>
        )}
      </Box>
    </SettingsLayout>
  );
};

export default index;

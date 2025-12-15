import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  Spinner,
  Switch,
  Text,
} from "@chakra-ui/react";
import { PRIVATE_PATHS } from "../../../routes/constants";
import useCustomToast from "../../../utils/notifications";
import { useNavigate, useParams } from "react-router-dom";
import {formatPermissionName} from "../../../utils/helpers"
import { CustomInput } from "../../../components/common/Inputs";
import GoBackTab from "../../../components/common/GoBackTab";
import { useGetPermissions, useGetRole, useUpdateRole } from "../../../services/query/settings";

const EditRole = () => {
  const { id } = useParams();
  const [values, setValues] = useState({ roleName: "" });
  const [selectedPermissions, setSelectedPermissions] = useState([]);

  const { data, isLoading } = useGetPermissions({ refetchOnWindowFocus: true });
  const {
    data: role,
    isLoading: isRole,
    refetch,
  } = useGetRole(id, {
    refetchOnWindowFocus: true,
  });



  const { errorToast, successToast } = useCustomToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (role?.data) {
      setValues({ roleName: role?.data?.name });
      setSelectedPermissions(role?.data?.permissions?.map((p) => p));
    }
  }, [role]);

  const { mutate, isLoading: isUpdating } = useUpdateRole({
    onSuccess: () => {
      successToast("Role updated successfully!");
      refetch();
      navigate(-1);
    },
    onError: (error) => {
      errorToast(
        error?.response?.data?.message || error?.message || "An error occurred"
      );
    },
  });

  const handleSubmit = () => {
    const matchedPermissions = selectedPermissions
      ?.map((permName) => {
        const matched = data?.data?.find((item) => item.name === permName);
        return matched ? matched?.id : null;
      })
      .filter(Boolean);

    mutate({
      roleName: values.roleName,
      permissionId: matchedPermissions,
      roleId: id,
    });
  };

  const handleTableCheckboxChange = (module, isChecked) => {
    let updatedPermissions = data?.data
      .filter((item) => item.module === module)
      .map((item) => item.name);

    if (isChecked) {
      setSelectedPermissions((prev) => [
        ...new Set([...prev, ...updatedPermissions]),
      ]);
    } else {
      setSelectedPermissions((prev) =>
        prev.filter((id) => !updatedPermissions.includes(id))
      );
    }
  };

  const handlePermissionCheckboxChange = (permissionId, isChecked) => {
    if (isChecked) {
      setSelectedPermissions((prev) => [...prev, permissionId]);
    } else {
      setSelectedPermissions((prev) =>
        prev.filter((id) => id !== permissionId)
      );
    }
  };

  return (
    <Box pb="50px">
      <GoBackTab />
      <Flex justifyContent="center" w="full">
        <Flex flexDir="column" align="center" w={{ base: "100%", md: "50%" }}>
          <Text
            fontSize="18px"
            fontWeight={700}
            color="#090C02"
            w="full"
            pb="12px"
            borderBottom="1px solid #E2E5DC"
          >
            Edit Role
          </Text>

          <Box w="full">
            <Flex flexDir="column" w="full" gap="24px" mt="24px">
              <CustomInput
                placeholder="Role Name"
                label="Name"
                name="roleName"
                value={values.roleName}
                onChange={(e) =>
                  setValues({ ...values, roleName: e.target.value })
                }
                optional
              />

              <Text color="#42526D" fontWeight={500} fontSize="14px">
                Permissions
              </Text>

              {isLoading || isRole ? (
                <Flex justifyContent="center" align="center">
                  <Spinner size="sm" />
                </Flex>
              ) : (
                <Box>
                  {data?.data
                    .reduce((acc, item) => {
                      if (!acc.includes(item.module)) acc.push(item.module);
                      return acc;
                    }, [])
                    .map((module, i) => (
                      <Box key={i} mb="20px">
                        <Flex align="center" justifyContent="space-between">
                          <Text color="#000" fontWeight={700} fontSize="14px">
                            {module}
                          </Text>
                          <Checkbox
                            onChange={(e) =>
                              handleTableCheckboxChange(
                                module,
                                e.target.checked
                              )
                            }
                            isChecked={data?.data
                              .filter((item) => item.module === module)
                              .every((item) =>
                                selectedPermissions.includes(item.name)
                              )}
                          />
                        </Flex>

                        <Flex flexDir="column" gap="20px" mt="20px">
                          {data?.data
                            .filter((item) => item.module === module)
                            .map((permission) => (
                              <Flex
                                key={permission.id}
                                pb="20px"
                                borderBottom="1px solid #D4D6D8"
                                justifyContent="space-between"
                                align="center"
                              >
                                <Flex
                                  align="center"
                                  gap="20px"
                                  color="#444648"
                                  fontSize="12px"
                                >
                                  <Text>
                                    {formatPermissionName(permission.name)}
                                  </Text>
                                </Flex>

                                <Flex align="center" gap="20px">
                                  <Switch
                                    size="sm"
                                    onChange={(e) =>
                                      handlePermissionCheckboxChange(
                                        permission.name,
                                        e.target.checked
                                      )
                                    }
                                    isChecked={selectedPermissions.includes(
                                      permission.name
                                    )}
                                  />
                                  <Text color="#444648" fontSize="12px">
                                    Yes
                                  </Text>
                                </Flex>
                              </Flex>
                            ))}
                        </Flex>
                      </Box>
                    ))}
                </Box>
              )}
            </Flex>

            <Flex gap="24px" mt="24px">
              <Button
                variant="secondary"
                w="45%"
                onClick={() => navigate(PRIVATE_PATHS.SYSTEM_ROLES)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                isLoading={isUpdating}
                onClick={handleSubmit}
                w="55%"
              >
                Update
              </Button>
            </Flex>
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
};

export default EditRole;

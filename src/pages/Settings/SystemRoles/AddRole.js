import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  Spinner,
  Switch,
  Text,
} from "@chakra-ui/react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { PRIVATE_PATHS } from "../../../routes/constants";
import useCustomToast from "../../../utils/notifications";
import { useNavigate } from "react-router-dom";
import { CustomInput, TextInput } from "../../../components/common/Inputs";
import GoBackTab from "../../../components/common/GoBackTab";
import {
  useAddRole,
  useGetPermissions,
} from "../../../services/query/settings";
import { formatPermissionName } from "../../../utils/helpers";

const AddRole = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [selectedPermissions, setSelectedPermissions] = useState([]);

  const { data, isLoading } = useGetPermissions({
    refetchOnWindowFocus: true,
  });

  const { errorToast, successToast } = useCustomToast();

  const navigate = useNavigate();

  const { mutate, isLoading: isAdding } = useAddRole({
    onSuccess: () => {
      successToast("Role created successfully!");
      navigate(PRIVATE_PATHS.SYSTEM_ROLES);
    },
    onError: (error) => {
      errorToast(
        error?.response?.data?.message || error?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = (values) => {
    mutate({
      roleName: values.name,
      permissionId: selectedPermissions,
    });
  };

  const handleTableCheckboxChange = (module, isChecked) => {
    let updatedPermissions = data?.data
      .filter((item) => item.module === module)
      .map((item) => item.id);

    if (isChecked) {
      setSelectedPermissions((prev) => [...prev, ...updatedPermissions]);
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
            Create Role
          </Text>

          <Box w="full">
            <Formik
              onSubmit={handleSubmit}
              initialValues={{
                name: "",
                description: "",
              }}
              validationSchema={Yup.object().shape({
                name: Yup.string().required("Role Name is required"),
                description: Yup.string().required("description is required"),
              })}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
              }) => (
                <Form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                    handleSubmit(e);
                  }}
                >
                  <Flex flexDir="column" w="full" gap="24px" mt="24px">
                    <Box w="full">
                      <CustomInput
                        placeholder="Role Name"
                        label="Name"
                        name="name"
                        value={values?.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        optional
                        error={(formSubmitted || touched?.name) && errors?.name}
                      />
                    </Box>
                    <Box>
                      <TextInput
                        optional
                        h="90px"
                        label="Description"
                        type="text"
                        name="description"
                        value={values.description}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={(formSubmitted || touched?.description) && errors.description}
                      />
                    </Box>

                    <Text color="#42526D" fontWeight={500} fontSize="14px">
                      Permissions
                    </Text>

                    {isLoading ? (
                      <Flex justifyContent="center" align="center">
                        <Spinner size="sm" />
                      </Flex>
                    ) : (
                      <Box>
                        {data?.data
                          ?.reduce((acc, item) => {
                            if (!acc.includes(item.module)) {
                              acc.push(item.module);
                            }
                            return acc;
                          }, [])
                          .map((module, i) => (
                            <Box key={i} mb="20px">
                              <Flex
                                align="center"
                                justifyContent="space-between"
                              >
                                <Text
                                  color="#000"
                                  fontWeight={700}
                                  fontSize="14px"
                                >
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
                                      selectedPermissions.includes(item.id)
                                    )}
                                />
                              </Flex>

                              <Flex flexDir="column" gap="20px" mt="20px">
                                {data?.data
                                  .filter((item) => item.module === module)
                                  .map((permission, i) => (
                                    <Flex
                                      pb="20px"
                                      borderBottom="1px solid #D4D6D8"
                                      justifyContent="space-between"
                                      w="100%"
                                      align="center"
                                      key={permission.id}
                                    >
                                      <Flex
                                        align="center"
                                        gap="20px"
                                        color="#444648"
                                        fontSize="12px"
                                      >
                                        <Text>{i + 1}.</Text>
                                        <Text fontSize="12px">
                                          {formatPermissionName(
                                            permission.name
                                          )}
                                        </Text>
                                      </Flex>

                                      <Flex
                                        align="center"
                                        gap="20px"
                                        color="#444648"
                                        fontSize="12px"
                                      >
                                        <Flex align="center" gap="8px">
                                          <Switch
                                            size="sm"
                                            onChange={(e) =>
                                              handlePermissionCheckboxChange(
                                                permission.id,
                                                e.target.checked
                                              )
                                            }
                                            isChecked={selectedPermissions.includes(
                                              permission.id
                                            )}
                                          />
                                        </Flex>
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
                      isLoading={isAdding}
                      w="55%"
                      type="submit"
                    >
                      Save
                    </Button>
                  </Flex>
                </Form>
              )}
            </Formik>
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
};

export default AddRole;

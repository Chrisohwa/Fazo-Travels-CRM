import React, { useState } from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { PRIVATE_PATHS } from "../../../routes/constants";
import useCustomToast from "../../../utils/notifications";
import { useNavigate } from "react-router-dom";
import {
  CustomInput,
  SelectInput,
  TextInput,
} from "../../../components/common/Inputs";
import GoBackTab from "../../../components/common/GoBackTab";
import {
  useAddPermission,
  useGetPermissions,
} from "../../../services/query/settings";

const AddPermission = () => {
  const { data, isLoading, refetch } = useGetPermissions({
    refetchOnWindowFocus: true,
  });

  function formatModuleName(moduleName) {
    return moduleName
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/^./, (char) => char.toUpperCase())
      .trim();
  }

  const permissionsData = data?.data ?? [];

  const groupedPermissions = permissionsData.reduce((acc, permission) => {
    const { module } = permission;
    const formattedModule = formatModuleName(module);
    if (!acc[formattedModule]) {
      acc[formattedModule] = [];
    }
    acc[formattedModule].push(permission);
    return acc;
  }, {});

  const moduleOptions = Object.keys(groupedPermissions)
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));

  const { errorToast, successToast } = useCustomToast();

  const navigate = useNavigate();

  const { mutate, isLoading: isAdding } = useAddPermission({
    onSuccess: () => {
      refetch();
      successToast("Permission created successfully!");
      navigate(PRIVATE_PATHS.PERMISSIONS);
    },
    onError: (error) => {
      errorToast(
        error?.response?.data?.message || error?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = (values) => {
    const { serviceName, ...rest } = values;
    const formattedValues = {
      ...rest,
      module: values.module.label,
      serviceName: "Fazo Crm",
    };
    mutate(formattedValues);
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
            Create Permission
          </Text>

          <Box w="full">
            <Formik
              onSubmit={handleSubmit}
              initialValues={{
                name: "",
                module: "",
                action: "",
              }}
              //   validationSchema={Yup.object().shape({
              //     name: Yup.string().required("Role Name is required"),
              //     module: Yup.string().required("module is required"),
              //     action: Yup.string().required("action is required"),
              //   })}
            >
              {({
                values,
                errors,
                touched,
                setValues,
                handleChange,
                handleBlur,
                handleSubmit,
                isValid,
                dirty,
              }) => (
                <Form onSubmit={handleSubmit}>
                  <Flex flexDir="column" w="full" gap="15px" mt="24px">
                    <Box w="full">
                      <CustomInput
                        placeholder="Role Name"
                        label="Name"
                        name="action"
                        value={values?.action}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        optional
                        error={errors?.name && touched?.name && errors?.name}
                      />
                    </Box>
                    <Box>
                      <TextInput
                        optional
                        h="40px"
                        label="Description"
                        type="text"
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </Box>

                    <Box pos="relative">
                      <Text
                        color="#1B2027"
                        fontSize="14px"
                        fontWeight={500}
                        lineHeight="20px"
                        mb="6px"
                        w="fit-content"
                      >
                        Group
                      </Text>
                      <SelectInput
                        opt
                        arrow
                        options={moduleOptions}
                        value={values.module}
                        onChange={(selectedOption) =>
                          setValues({
                            ...values,
                            module: selectedOption,
                          })
                        }
                      />
                    </Box>
                  </Flex>

                  <Flex gap="24px" mt="40px">
                    <Button
                      variant="secondary"
                      w="45%"
                      onClick={() => navigate(PRIVATE_PATHS.ROLES)}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="primary"
                      w="55%"
                      type="submit"
                      isDisabled={!isValid || !dirty}
                      isLoading={isLoading}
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

export default AddPermission;

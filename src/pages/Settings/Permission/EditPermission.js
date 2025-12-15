import React from "react";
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
  useGetPermission,
  useGetPermissions,
  useUpdatePermission,
} from "../../../services/query/settings";

const EditPermission = () => {
  const {
    data,
    isLoading: isPermListLoading,
    refetch,
  } = useGetPermissions({
    refetchOnWindowFocus: true,
  });

  const { data: permData, isLoading: isPermDataLoading } = useGetPermission({
    refetchOnWindowFocus: true,
  });

  const { errorToast, successToast } = useCustomToast();
  const navigate = useNavigate();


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
    if (!acc[formattedModule]) acc[formattedModule] = [];
    acc[formattedModule].push(permission);
    return acc;
  }, {});

  const moduleOptions = Object.keys(groupedPermissions)
    .sort((a, b) => a.localeCompare(b))
    .map((label) => ({
      label,
      value: label,
    }));

  const { mutate: updatePerm, isLoading: isUpdating } = useUpdatePermission({
    onSuccess: () => {
      refetch();
      successToast("Permission updated successfully!");
      navigate(PRIVATE_PATHS.PERMISSIONS);
    },
    onError: (error) => {
      errorToast(
        error?.response?.data?.message || error?.message || "An Error occurred"
      );
    },
  });

  const rawModule = permData?.data?.module;
  const formattedModule = rawModule ? formatModuleName(rawModule) : "";

  const initialValues = {
    name: permData?.data?.name || "",
    action: permData?.data?.action || "",
    module: moduleOptions.find((opt) => opt.value === formattedModule) || null,
  };

  const handleSubmit = (values) => {
    const formattedValues = {
      id: permData?.data?.id,
      name: values.name,
      action: values.action,
      module: values.module.value.replace(/\s+/g, ""),
      serviceName: "Fazo Crm",
    };
    updatePerm(formattedValues);
  };

  const isLoading = isPermListLoading || isPermDataLoading;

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
            Edit Permission
          </Text>

          <Box w="full">
            <Formik
              enableReinitialize
              initialValues={initialValues}
              onSubmit={handleSubmit}
            //   validationSchema={Yup.object().shape({
            //     name: Yup.string().required("Name is required"),
            //     action: Yup.string().required("Action is required"),
            //     module: Yup.object().required("Module is required"),
            //   })}
            >
              {({
                values,
                errors,
                touched,
                setValues,
                handleChange,
                handleBlur,
                isValid,
                dirty,
              }) => (
                <Form>
                  <Flex flexDir="column" w="full" gap="15px" mt="24px">
                    <Box w="full">
                      <CustomInput
                        optional
                        label="Action"
                        name="action"
                        value={values.action}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.action && errors.action}
                      />
                    </Box>
                    <Box>
                      <TextInput
                        optional
                        h="40px"
                        label="Description"
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.name && errors.name}
                      />
                    </Box>
                    <Box pos="relative">
                      <Text
                        color="#1B2027"
                        fontSize="12px"
                        fontWeight={500}
                        lineHeight="20px"
                        mb="6px"
                      >
                        Group
                      </Text>
                      <SelectInput
                        arrow
                        options={moduleOptions}
                        value={values.module}
                        onChange={(selectedOption) =>
                          setValues({ ...values, module: selectedOption })
                        }
                        error={touched.module && errors.module}
                      />
                    </Box>
                  </Flex>

                  <Flex gap="24px" mt="40px">
                    <Button
                      variant="secondary"
                      w="45%"
                      onClick={() => navigate(PRIVATE_PATHS.PERMISSIONS)}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="primary"
                      w="55%"
                      type="submit"
                      isDisabled={!isValid || !dirty}
                      isLoading={isUpdating}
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

export default EditPermission;

import { React, useEffect } from "react";
import {
  Box,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Text,
  Button,
} from "@chakra-ui/react";
import { AuthInput, SelectInput } from "../../../common/Inputs";
import DateInput from "../../../common/DateInput";
import { useBreakpointValue } from "@chakra-ui/react";
import { Formik, Form } from "formik";
import {
  otherPackagesValues,
  otherPackagesValidationSchema,
} from "../../../../utils/validation";
import useCustomToast from "../../../../utils/notifications";
import { formatToTimestamp } from "../../../../utils/helpers";
import { useCreatePackage } from "../../../../services/query/workLog";
import { getUserIdFromToken } from "../../../../utils/jwtEmail";
import { useGetStaff, useGetUser } from "../../../../services/query/account";
import {
  useGetClientByRelationshipOfficer,
  useGetClients,
} from "../../../../services/query/client";

const AddOtherPackages = ({ isOpen, onClose, refetch }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const userId = getUserIdFromToken();
  const { data: getStaff, isLoading: isGetting } = useGetStaff(userId, {
    refetchOnWindowFocus: true,
  });

  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";

  const {
    data,
    isLoading: loadingRel,
    refetch: refetchRel,
  } = useGetClientByRelationshipOfficer(userId, !isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const {
    data: allClients,
    isLoading: isClients,
    refetch: refetchClient,
  } = useGetClients(10, 1, "", isSuperAdmin, {
    refetchOnWindowFocus: true,
  });

  const mainData = isSuperAdmin ? allClients : data;
  const loading = isSuperAdmin ? isClients : loadingRel;
  const refetchAll = isSuperAdmin ? refetchClient : refetchRel;

  useEffect(() => {
    refetchAll();
  }, []);

  const { errorToast, successToast } = useCustomToast();
  const { mutate, isLoading } = useCreatePackage({
    onSuccess: (res) => {
      refetch();
      successToast(res?.message);
      onClose();
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const clientNames =
    mainData?.data.map((item) => ({
      id: item.leadId,
      name: item.clientName,
    })) || [];

  const clientOptions = clientNames
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((item) => ({
      value: item.id,
      label: item.name,
    }));

  const handleSubmit = (values, { resetForm }) => {
    const {
      operationOfficer,
      operationOfficerId,
      clientName,
      beneficiaryPhoneNumber,
      status,
      ...rest
    } = values;
    const clientId = values?.clientName?.value;
    const formattedValues = {
      ...rest,
      beneficiaryPhoneNumber: String(values.beneficiaryPhoneNumber),
      operationOfficerId: getStaff?.data?.id,
      durationOfService: formatToTimestamp(values.durationOfService),
      clientId,
    };

    mutate(formattedValues, { resetForm });
  };

  return (
    <Drawer
      autoFocus={false}
      isOpen={isOpen}
      placement={isMobile ? "bottom" : "right"}
      onClose={onClose}
      size="md"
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
          <Box color="#444648" fontSize="10px" fontWeight={600}>
            <Formik
              initialValues={otherPackagesValues}
              onSubmit={handleSubmit}
              validationSchema={otherPackagesValidationSchema}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleSubmit,
                handleBlur,
                setValues,
                isValid,
                dirty,
              }) => (
                <Flex flexDir="column" font>
                  <Box
                    fontSize="18px"
                    color="#090C02"
                    my={{ base: "0px", md: "20px" }}
                    borderBottom="1px solid #E4E6E8"
                  >
                    <Text py="5px">Input Service</Text>
                  </Box>
                  <Form onSubmit={handleSubmit}>
                    <Flex
                      flexDir="column"
                      pl={{ base: "0px", md: "10px" }}
                      gap="13px"
                      fontSize="10px"
                    >
                      <Box pos="relative">
                        <SelectInput
                          opt
                          arrow
                          name="clientName"
                          label="Client Name"
                          isLoading={loading}
                          options={clientOptions}
                          value={values.clientName}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              clientName: selectedOption,
                            })
                          }
                        />
                      </Box>

                      <AuthInput
                        optional
                        name="beneficiaryName"
                        label="Beneficiary Name"
                        onChange={handleChange}
                        value={values.beneficiaryName}
                        onBlur={handleBlur}
                        error={
                          errors?.beneficiaryName &&
                          touched?.beneficiaryName &&
                          errors?.beneficiaryName
                        }
                      />

                      <AuthInput
                        optional
                        name="beneficiaryPhoneNumber"
                        label="Phone Number"
                        type="number"
                        onChange={handleChange}
                        value={values.beneficiaryPhoneNumber}
                        onBlur={handleBlur}
                        error={
                          errors?.beneficiaryPhoneNumber &&
                          touched?.beneficiaryPhoneNumber &&
                          errors?.beneficiaryPhoneNumber
                        }
                      />

                      <AuthInput
                        optional
                        name="email"
                        label="Email"
                        type="email"
                        onChange={handleChange}
                        value={values.email}
                        onBlur={handleBlur}
                        error={errors?.email && touched?.email && errors?.email}
                      />

                      <AuthInput
                        optional
                        name="socialMediaContact"
                        label="Social Media Contact"
                        onChange={handleChange}
                        value={values.socialMediaContact}
                        onBlur={handleBlur}
                        error={
                          errors?.socialMediaContact &&
                          touched?.socialMediaContact &&
                          errors?.socialMediaContact
                        }
                      />

                      <AuthInput
                        optional
                        name="requiredService"
                        label="Required Service"
                        onChange={handleChange}
                        value={values.requiredService}
                        onBlur={handleBlur}
                        error={
                          errors?.requiredService &&
                          touched?.requiredService &&
                          errors?.requiredService
                        }
                      />

                      <Box className="regDate" w="full">
                        <Text
                          color="#42526D"
                          fontSize="14px"
                          fontWeight={500}
                          lineHeight="20px"
                          mb="6px"
                          w="fit-content"
                        >
                          Duration of Service
                        </Text>
                        <DateInput
                          value={values.durationOfService}
                          minDate={new Date()}
                          onChange={(date) =>
                            setValues({ ...values, durationOfService: date })
                          }
                        />
                      </Box>

                      <Flex w="full" gap="10px" py="20px">
                        <Button
                          onClick={onClose}
                          w="full"
                          py="17px"
                          px="26px"
                          bg="transparent"
                          color="#A11212"
                          border="1px solid #A11212"
                          borderRadius="4px"
                          fontSize="14px"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          w="full"
                          py="17px"
                          px="26px"
                          borderRadius="4px"
                          fontSize="14px"
                          isDisabled={!isValid || !dirty}
                          isLoading={isLoading}
                        >
                          Save
                        </Button>
                      </Flex>
                    </Flex>
                  </Form>
                </Flex>
              )}
            </Formik>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default AddOtherPackages;

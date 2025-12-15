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
import { AuthInput, SelectInput, CheckInput } from "../../../common/Inputs";
import { useBreakpointValue } from "@chakra-ui/react";
import DateInput from "../../../common/DateInput";
import { Formik, Form } from "formik";
import {
  getNumber,
  formatNumberWithCommas,
  formatToTimestamp,
} from "../../../../utils/helpers";
import {
  useGetCountries,
  useGetUser,
} from "../../../../services/query/account";
import { useGetStaff } from "../../../../services/query/account";
import {
  accommodationValues,
  accommodationValidationSchema,
} from "../../../../utils/validation";
import useCustomToast from "../../../../utils/notifications";
import { useCreateAccomodation } from "../../../../services/query/workLog";
import { getUserIdFromToken } from "../../../../utils/jwtEmail";
import {
  useGetClientByRelationshipOfficer,
  useGetClients,
} from "../../../../services/query/client";

const AddAccomodation = ({ isOpen, refetch, onClose }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { errorToast, successToast } = useCustomToast();
  const userId = getUserIdFromToken();

  const { data: getStaff, isLoading: isGetting } = useGetStaff(userId, {
    refetchOnWindowFocus: true,
  });

  const { data: countries, isLoading: isCountries } = useGetCountries();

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

  const countryOptions = countries?.data
    ?.map((item, i) => ({
      value: item?.name,
      label: item?.name,
    }))
    ?.sort((a, b) => a.label.localeCompare(b.label));

  const { mutate, isLoading } = useCreateAccomodation({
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

  const handleSubmit = (values, { resetForm }) => {
    const {
      operationOfficer,
      beneficiaryPhoneNumber,
      staffName,
      status,
      clientName,
      checkInDate,
      checkOutDate,
      budget,
      intendedCountryOfDestination,
      ...rest
    } = values;
    const formattedValues = {
      ...rest,
      beneficiaryPhoneNumber: String(values?.beneficiaryPhoneNumber),
      operationOfficerId: getStaff?.data?.id,
      clientId: values?.clientName?.value,
      checkInDate: formatToTimestamp(checkInDate),
      budget: Number(budget.replace(/,/g, "")),
      checkOutDate: formatToTimestamp(checkOutDate),
      intendedCountryOfDestination: values.intendedCountryOfDestination?.label,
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
              initialValues={accommodationValues}
              onSubmit={handleSubmit}
              validationSchema={accommodationValidationSchema}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                setValues,
                handleSubmit,
                handleBlur,
                isValid,
                dirty,
                resetForm,
              }) => {
                return (
                  <Flex flexDir="column" font>
                    <Box
                      fontSize="18px"
                      color="#090C02"
                      my={{ base: "0px", md: "20px" }}
                      borderBottom="1px solid #E4E6E8"
                    >
                      <Text py="5px">Input Service</Text>
                    </Box>
                    <Form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSubmit(values, { resetForm });
                      }}
                    >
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

                        <CheckInput
                          title="Group Accommodation"
                          isChecked={values.groupAccomodation}
                          onChange={() =>
                            setValues({
                              ...values,
                              groupAccomodation: true,
                              individualAccomodation: false,
                            })
                          }
                        />

                        <CheckInput
                          title="Individual Accommodation"
                          isChecked={values.individualAccomodation}
                          onChange={() =>
                            setValues({
                              ...values,
                              individualAccomodation: true,
                              groupAccomodation: false,
                            })
                          }
                        />

                        <AuthInput
                          optional
                          name="numberOfOccupants"
                          type="text"
                          label="Number of Occupants"
                          onChange={(e) => {
                            let numStr = getNumber(e.target.value);

                            const formattedValue = numStr
                              ? formatNumberWithCommas(numStr)
                              : "";

                            setValues({
                              ...values,
                              numberOfOccupants: formattedValue,
                            });
                          }}
                          value={values.numberOfOccupants}
                          onBlur={handleBlur}
                          error={
                            errors?.numberOfOccupants &&
                            touched?.numberOfOccupants &&
                            errors?.numberOfOccupants
                          }
                        />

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
                          type="number"
                          label="Beneficiary Phone Number"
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
                          type="email"
                          label="Email"
                          onChange={handleChange}
                          value={values.email}
                          onBlur={handleBlur}
                          error={
                            errors?.email && touched?.email && errors?.email
                          }
                        />

                        <SelectInput
                          label="Intended Country of Destination"
                          isLoading={isCountries}
                          name="intendedCountryOfDestination"
                          options={countryOptions}
                          value={values.intendedCountryOfDestination}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              intendedCountryOfDestination: selectedOption,
                            })
                          }
                          onBlur={handleBlur}
                        />

                        <AuthInput
                          optional
                          name="intendedCityAndState"
                          label="Intended City and State"
                          onChange={handleChange}
                          value={values.intendedCityAndState}
                          onBlur={handleBlur}
                          error={
                            errors?.intendedCityAndState &&
                            touched?.intendedCityAndState &&
                            errors?.intendedCityAndState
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
                            Check-In Date
                          </Text>
                          <DateInput
                            value={values.checkInDate}
                            minDate={new Date()}
                            onChange={(date) =>
                              setValues({ ...values, checkInDate: date })
                            }
                          />
                        </Box>

                        <Box className="regDate" w="full">
                          <Text
                            color="#42526D"
                            fontSize="14px"
                            fontWeight={500}
                            lineHeight="20px"
                            mb="6px"
                            w="fit-content"
                          >
                            Check-Out Date
                          </Text>
                          <DateInput
                            value={values.checkOutDate}
                            minDate={new Date()}
                            onChange={(date) =>
                              setValues({ ...values, checkOutDate: date })
                            }
                          />
                        </Box>

                        <AuthInput
                          optional
                          name="budget"
                          type="text"
                          label="Budget"
                          onChange={(e) => {
                            let numStr = getNumber(e.target.value);

                            const formattedValue = numStr
                              ? formatNumberWithCommas(numStr)
                              : "";

                            setValues({
                              ...values,
                              budget: formattedValue,
                            });
                          }}
                          value={values.budget}
                          onBlur={handleBlur}
                          error={
                            errors?.budget && touched?.budget && errors?.budget
                          }
                        />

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
                );
              }}
            </Formik>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default AddAccomodation;

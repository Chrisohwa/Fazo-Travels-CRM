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
  Switch,
} from "@chakra-ui/react";
import { AuthInput, SelectInput } from "../../../common/Inputs";
import DateInput from "../../../common/DateInput";
import { getUserIdFromToken } from "../../../../utils/jwtEmail";
import {
  getNumber,
  formatNumberWithCommas,
  formatToTimestamp,
} from "../../../../utils/helpers";
import { useCreateFlight } from "../../../../services/query/workLog";
import { useGetStaff, useGetUser } from "../../../../services/query/account";
import { useBreakpointValue } from "@chakra-ui/react";
import { Formik, Form } from "formik";
import {
  flightValues,
  flightValidationSchema,
} from "../../../../utils/validation";
import useCustomToast from "../../../../utils/notifications";
import {
  useGetClientByRelationshipOfficer,
  useGetClients,
} from "../../../../services/query/client";

const AddFlight = ({ isOpen, refetch, onClose }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { errorToast, successToast } = useCustomToast();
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

  const { mutate, isLoading } = useCreateFlight({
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

  const invoiceOptions = ["Invoiced", "Not-Invoiced"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));

  // const serviceOptions = ["Flight", "Visa", "Accommodation", "Protocol", "Other Packages"]
  //   .sort((a, b) => a.localeCompare(b))
  //   ?.map((item, i) => ({
  //     value: Number(i) + 1,
  //     label: item,
  //   }));
  const serviceOptions = (key) => {
    const service = {
      flight: 1,
      package: 2,
      protocol: 3,
      visa: 4,
      accomodation: 5,
    };
    return service[key.toLowerCase()];
  };

  const handleSubmit = (values, { resetForm }) => {
    const clientId = values?.clientName?.value;
    const {
      operationOfficerId,
      clientName,
      cost,
      staffName,
      amount,
      margin,
      svc,
      invoiceStatus,
      ...rest
    } = values;

    const formattedValues = {
      ...rest,
      operationOfficerId: getStaff?.data?.id,
      cost: Number(String(cost).replace(/,/g, "")),
      amount: Number(String(amount).replace(/,/g, "")),
      margin: Number(String(margin).replace(/,/g, "")),
      date: formatToTimestamp(values.date),
      travelDate: formatToTimestamp(values.travelDate),
      reminderDate:
        values.setReminderNotification == false
          ? ""
          : formatToTimestamp(values.reminderDate),
      returnDate: formatToTimestamp(values.returnDate),
      invoiceStatus: values?.invoiceStatus?.label,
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
          sx={{
            fontFamily: "Open Sans",
          }}
        >
          <Box color="#444648" fontSize="10px" fontWeight={600}>
            <Box
              fontSize="18px"
              color="#090C02"
              my={{ base: "0px", md: "20px" }}
              borderBottom="1px solid #E4E6E8"
            >
              <Text py="5px">Input Activity</Text>
            </Box>
            <Formik
              initialValues={flightValues}
              onSubmit={handleSubmit}
              validationSchema={flightValidationSchema}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleSubmit,
                setValues,
                handleBlur,
                isValid,
                dirty,
              }) => (
                <Form onSubmit={handleSubmit}>
                  <Flex flexDir="column" gap="13px">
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
                      label="Beneficiary Phone Number"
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
                    <Box className="regDate" w="full">
                      <Text
                        color="#1B2027"
                        fontSize="14px"
                        fontWeight={500}
                        lineHeight="20px"
                        mb="6px"
                        w="fit-content"
                      >
                        Date
                      </Text>
                      <DateInput
                        value={values.date}
                        minDate={new Date()}
                        onChange={(date) =>
                          setValues({ ...values, date: date })
                        }
                      />
                    </Box>

                    <AuthInput
                      optional
                      name="flightNumber"
                      label="Flight Number"
                      onChange={handleChange}
                      value={values.flightNumber}
                      onBlur={handleBlur}
                      error={
                        errors?.flightNumber &&
                        touched?.flightNumber &&
                        errors?.flightNumber
                      }
                    />

                    <AuthInput
                      optional
                      name="airline"
                      label="Airline"
                      onChange={handleChange}
                      value={values.airline}
                      onBlur={handleBlur}
                      error={
                        errors?.airline && touched?.airline && errors?.airline
                      }
                    />

                    <AuthInput
                      optional
                      name="route"
                      label="Route"
                      onChange={handleChange}
                      value={values.route}
                      onBlur={handleBlur}
                      error={errors?.route && touched?.route && errors?.route}
                    />

                    <Box className="regDate" w="full">
                      <Text
                        color="#1B2027"
                        fontSize="14px"
                        fontWeight={500}
                        lineHeight="20px"
                        mb="6px"
                        w="fit-content"
                      >
                        Travel Date
                      </Text>
                      <DateInput
                        value={values.travelDate}
                        minDate={new Date()}
                        onChange={(date) =>
                          setValues({ ...values, travelDate: date })
                        }
                      />
                    </Box>

                    {/* Switch Section */}

                    <Flex
                      lineHeight="20px"
                      fontSize="14px"
                      align="center"
                      gap="8px"
                    >
                      <Switch
                        isChecked={values.setReminderNotification}
                        onChange={() => {
                          if (!values.setReminderNotification) {
                            setValues({
                              ...values,
                              reminderDate: new Date(),
                              setReminderNotification: true,
                            });
                          } else {
                            setValues({
                              ...values,
                              reminderDate: null,
                              setReminderNotification: false,
                            });
                          }
                        }}
                      />
                      <Box w="full">
                        <Text
                          color="#344054"
                          mb={values.setReminderNotification ? "8px" : "0"}
                        >
                          Set Reminder Notification
                        </Text>
                        <Flex
                          display={
                            values.setReminderNotification ? "flex" : "none"
                          }
                          align="center"
                          gap="4px"
                          fontWeight={600}
                        >
                          <Box className="regDate" w="full">
                            <DateInput
                              minDate={new Date()}
                              value={values.reminderDate}
                              onChange={(date) =>
                                setValues({ ...values, reminderDate: date })
                              }
                            />
                          </Box>
                        </Flex>
                      </Box>
                    </Flex>

                    <Box className="regDate" w="full">
                      <Text
                        color="#1B2027"
                        fontSize="14px"
                        fontWeight={500}
                        lineHeight="20px"
                        mb="6px"
                        w="fit-content"
                      >
                        Return Date
                      </Text>
                      <DateInput
                        value={values.returnDate}
                        minDate={new Date()}
                        onChange={(date) =>
                          setValues({ ...values, returnDate: date })
                        }
                      />
                    </Box>

                    <AuthInput
                      optional
                      name="bookingReference"
                      label="Booking Reference"
                      onChange={handleChange}
                      type="number"
                      value={values.bookingReference}
                      onBlur={handleBlur}
                      error={
                        errors?.bookingReference &&
                        touched?.bookingReference &&
                        errors?.bookingReference
                      }
                    />

                    <AuthInput
                      optional
                      name="cost"
                      label="Cost"
                      onChange={(e) => {
                        let numStr = getNumber(e.target.value);

                        const formattedValue = numStr
                          ? formatNumberWithCommas(numStr)
                          : "";

                        setValues({
                          ...values,
                          cost: formattedValue,
                        });
                      }}
                      value={values.cost}
                      onBlur={handleBlur}
                      error={errors?.cost && touched?.cost && errors?.cost}
                    />

                    <AuthInput
                      optional
                      name="amount"
                      label="Amount"
                      onChange={(e) => {
                        let numStr = getNumber(e.target.value);

                        const formattedValue = numStr
                          ? formatNumberWithCommas(numStr)
                          : "";

                        setValues({
                          ...values,
                          amount: formattedValue,
                        });
                      }}
                      value={values.amount}
                      onBlur={handleBlur}
                      error={
                        errors?.amount && touched?.amount && errors?.amount
                      }
                    />

                    <AuthInput
                      optional
                      name="business"
                      label="Business"
                      onChange={handleChange}
                      value={values.business}
                      onBlur={handleBlur}
                      error={
                        errors?.business &&
                        touched?.business &&
                        errors?.business
                      }
                    />
                    <AuthInput
                      optional
                      name="margin"
                      label="Margin"
                      type="number"
                      onChange={handleChange}
                      value={values.margin}
                      onBlur={handleBlur}
                      error={
                        errors?.margin && touched?.margin && errors?.margin
                      }
                    />

                    <Box pos="relative">
                      <SelectInput
                        opt
                        arrow
                        label="Invoice"
                        options={invoiceOptions}
                        value={values.invoiceStatus}
                        onChange={(selectedOption) =>
                          setValues({
                            ...values,
                            invoiceStatus: selectedOption,
                          })
                        }
                      />
                    </Box>

                    <AuthInput
                      optional
                      name="remarks"
                      label="Remarks"
                      onChange={handleChange}
                      value={values.remarks}
                      onBlur={handleBlur}
                      error={
                        errors?.remarks && touched?.remarks && errors?.remarks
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
                        isLoading={isLoading}
                        isDisabled={!isValid || !dirty}
                      >
                        Save
                      </Button>
                    </Flex>
                  </Flex>
                </Form>
              )}
            </Formik>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default AddFlight;

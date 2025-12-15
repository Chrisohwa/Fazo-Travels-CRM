import React from "react";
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
import { AuthInput } from "../../common/Inputs";
import { Formik, Form } from "formik";
import {
  serviceFlightValues,
  serviceFlightValidationSchema,
} from "../../../utils/validation";
import {
  formatNumberWithCommas,
  formatToTimestamp,
  getNumber,
} from "../../../utils/helpers";
import DateInput from "../../common/DateInput";
import { useCreateFlight } from "../../../services/query/client";
import useCustomToast from "../../../utils/notifications";

const AddFlight = ({ isOpen, leadId, refetch, onClose, operationOfficer }) => {
  const { errorToast, successToast } = useCustomToast();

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

  const handleSubmit = (values, { resetForm }) => {
    const { cost, amount, margin, svc, ...rest } = values;
    const formattedValues = {
      ...rest,
      serviceName: "Flight",
      leadId,
      operationOfficer,
      cost: Number(cost.replace(/,/g, "")),
      amount: Number(amount.replace(/,/g, "")),
      margin: Number(margin.replace(/,/g, "")),
      svc: Number(svc.replace(/,/g, "")),
      travelDate: formatToTimestamp(values.travelDate),
      reminderDate: formatToTimestamp(values.reminderDate),
      returnDate: formatToTimestamp(values.returnDate),
    };
    mutate(formattedValues, { resetForm });
  };

  return (
    <Drawer
      autoFocus={false}
      isOpen={isOpen}
      placement="right"
      size="lg"
      onClose={onClose}
    >
      <DrawerOverlay />
      <DrawerContent borderTopLeftRadius="16px" borderBottomLeftRadius="16px">
        <DrawerBody
          overflowY="scroll"
          borderRadius="16px"
          sx={{
            fontSize: "10px",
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
              <Text py="5px">Input Service</Text>
            </Box>
            <Formik
              initialValues={serviceFlightValues}
              onSubmit={handleSubmit}
              validationSchema={serviceFlightValidationSchema}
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
              }) => (
                <Form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit(values, { resetForm });
                  }}
                >
                  <Flex flexDir="column" gap="16px">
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
                      name="beneficiary"
                      label="Beneficiary"
                      onChange={handleChange}
                      value={values.beneficiary}
                      onBlur={handleBlur}
                      error={
                        errors?.beneficiary &&
                        touched?.beneficiary &&
                        errors?.beneficiary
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

                    <AuthInput
                      optional
                      name="clientEmail"
                      label="Client Email"
                      onChange={handleChange}
                      value={values.clientEmail}
                      onBlur={handleBlur}
                      error={
                        errors?.clientEmail &&
                        touched?.clientEmail &&
                        errors?.clientEmail
                      }
                    />

                    <AuthInput
                      optional
                      name="clientPhoneNumber"
                      label="Client Phone Number"
                      type="tel"
                      onChange={handleChange}
                      value={values.clientPhoneNumber}
                      onBlur={handleBlur}
                      error={
                        errors?.clientPhoneNumber &&
                        touched?.clientPhoneNumber &&
                        errors?.clientPhoneNumber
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
                        color="#42526D"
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
                        minDate={new Date(values.travelDate)}
                        onChange={(date) =>
                          setValues({ ...values, returnDate: date })
                        }
                      />
                    </Box>

                    <AuthInput
                      optional
                      name="ticketNumber"
                      label="Ticket Number"
                      onChange={handleChange}
                      value={values.ticketNumber}
                      onBlur={handleBlur}
                      error={
                        errors?.ticketNumber &&
                        touched?.ticketNumber &&
                        errors?.ticketNumber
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
                      type="text"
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
                      onChange={handleChange}
                      value={values.margin}
                      onBlur={handleBlur}
                      error={
                        errors?.margin && touched?.margin && errors?.margin
                      }
                    />

                    <AuthInput
                      optional
                      name="svc"
                      label="SVC"
                      onChange={handleChange}
                      value={values.svc}
                      onBlur={handleBlur}
                      error={errors?.svc && touched?.svc && errors?.svc}
                    />

                    <AuthInput
                      optional
                      name="invoiceStatus"
                      label="Invoice Status"
                      onChange={handleChange}
                      value={values.invoiceStatus}
                      onBlur={handleBlur}
                      error={
                        errors?.invoiceStatus &&
                        touched?.invoiceStatus &&
                        errors?.invoiceStatus
                      }
                    />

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
                        isLoading={isLoading}
                        fontSize="14px"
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

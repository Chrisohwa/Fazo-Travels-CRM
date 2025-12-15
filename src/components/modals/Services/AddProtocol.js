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
} from "@chakra-ui/react";
import { AuthInput } from "../../common/Inputs";
import { Formik, Form } from "formik";
import {
  serviceProtocolValues,
  serviceProtocolValidationSchema,
} from "../../../utils/validation";
import { formatTime, formatToTimestamp } from "../../../utils/helpers";
import DateInput from "../../common/DateInput";
import { useCreateProtocol } from "../../../services/query/client";
import useCustomToast from "../../../utils/notifications";
import TimeInput from "../../common/TimeInput";

const AddProtocol = ({
  isOpen,
  leadId,
  refetch,
  onClose,
  operationOfficer,
}) => {
  const { errorToast, successToast } = useCustomToast();

  const { mutate, isLoading } = useCreateProtocol({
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
    const { dateOfFlight, ...rest } = values;
    const formattedValues = {
      ...rest,
      serviceName: "Protocol",
      leadId,
      operationOfficer,
      dateOfFlight: formatToTimestamp(values.dateOfFlight),
      timeOfFlight: formatTime(values.dateOfFlight),
    };
    mutate(formattedValues, { resetForm });
  };

  return (
    <Drawer
      autoFocus={false}
      isOpen={isOpen}
      placement="right"
      size={["sm", "sm", "sm", "sm"]}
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
              initialValues={serviceProtocolValues}
              onSubmit={handleSubmit}
              validationSchema={serviceProtocolValidationSchema}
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

                    <Box className="regDate" w="full">
                      <Text
                        color="#42526D"
                        fontSize="14px"
                        fontWeight={500}
                        lineHeight="20px"
                        mb="6px"
                        w="fit-content"
                      >
                        Date of Flight
                      </Text>
                      <DateInput
                        value={values.dateOfFlight}
                        minDate={new Date()}
                        onChange={(date) =>
                          setValues({ ...values, dateOfFlight: date })
                        }
                      />
                    </Box>

                    <Box className="regTime" w="full">
                      <Text
                        color="#42526D"
                        fontSize="14px"
                        fontWeight={500}
                        lineHeight="20px"
                        mb="6px"
                        w="fit-content"
                      >
                        Time of Flight
                      </Text>
                      <TimeInput
                        value={values.timeOfFlight}
                        minDate={new Date()}
                        onChange={(date) =>
                          setValues({ ...values, timeOfFlight: date })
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

export default AddProtocol;

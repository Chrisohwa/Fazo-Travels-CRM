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
import { AuthInput, SelectInput } from "../../common/Inputs";
import { Formik, Form } from "formik";
import {
  serviceAccomdationValues,
  serviceAccomodationValidationSchema,
} from "../../../utils/validation";
import {
  formatNumberWithCommas,
  formatToTimestamp,
  getNumber,
} from "../../../utils/helpers";
import DateInput from "../../common/DateInput";
import { useCreateAccomodation } from "../../../services/query/client";
import useCustomToast from "../../../utils/notifications";
import { useGetCountries } from "../../../services/query/account";

const AddAccommodation = ({
  isOpen,
  leadId,
  refetch,
  onClose,
  operationOfficer,
}) => {
  const { errorToast, successToast } = useCustomToast();
  const { data: countries, isLoading: isCountries } = useGetCountries();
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
      checkInDate,
      checkOutDate,
      intendedCountryOfDestination,
      numberOfOccupants,
      budget,
      ...rest
    } = values;
    const formattedValues = {
      ...rest,
      serviceName: "Accommodation",
      leadId,
      operationOfficer,
      intendedCountryOfDestination: intendedCountryOfDestination.value,
      checkInDate: formatToTimestamp(values.checkInDate),
      budget: Number(budget.replace(/,/g, "")),
      numberOfOccupants: Number(numberOfOccupants),
      checkOutDate: formatToTimestamp(values.checkOutDate),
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
              initialValues={serviceAccomdationValues}
              onSubmit={handleSubmit}
              validationSchema={serviceAccomodationValidationSchema}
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
                        minDate={values.checkInDate}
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

                    <AuthInput
                      optional
                      name="numberOfOccupants"
                      label="Number of Occupants"
                      onChange={handleChange}
                      type="number"
                      value={values.numberOfOccupants}
                      onBlur={handleBlur}
                      error={
                        errors?.numberOfOccupants &&
                        touched?.numberOfOccupants &&
                        errors?.numberOfOccupants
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

export default AddAccommodation;

import React, { useRef, useState } from "react";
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
  serviceVisaValues,
  serviceVisaValidationSchema,
} from "../../../utils/validation";
import { useCreateVisa } from "../../../services/query/client";
import useCustomToast from "../../../utils/notifications";
import { convertToBase64, getAssetType } from "../../../utils/helpers";
import Upload from "../../common/Upload";
import { getEmailFromToken } from "../../../utils/jwtEmail";
import { useGetCountries } from "../../../services/query/account";

const AddVisa = ({ isOpen, leadId, refetch, onClose, operationOfficer }) => {
  const [files, setFiles] = useState({
    invoiceAttachment: {},
  });
  const { data: countries, isLoading: isCountries } = useGetCountries();
  const countryOptions = countries?.data
    ?.map((item, i) => ({
      value: item?.name,
      label: item?.name,
    }))
    ?.sort((a, b) => a.label.localeCompare(b.label));

  const invoiceAttachment = useRef(null);
  const isDisabled = !files.invoiceAttachment?.base64Content;

  const handleUploadChange = async (e, { name }) => {
    const newFile = e.target.files[0];
    if (!newFile) return;

    try {
      const base64Content = await convertToBase64(newFile);
      const documentExtension = getAssetType(newFile);
      setFiles((prevFiles) => ({
        ...prevFiles,
        [name]: {
          documentName: newFile.name,
          documentExtension,
          base64Content,
        },
      }));
    } catch (error) {
      console.error("Error converting file to base64:", error);
    }
  };

  const handleRemove = (nameToRemove) => {
    setFiles((prevFiles) => ({
      ...prevFiles,
      [nameToRemove]: {},
    }));
  };

  const { errorToast, successToast } = useCustomToast();

  const { mutate, isLoading } = useCreateVisa({
    onSuccess: (res) => {
      refetch();
      successToast(res?.message);
      onClose();
      setFiles({ invoiceAttachment: {} });
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });
  const email = getEmailFromToken();

  const handleSubmit = (values, { resetForm }) => {
    const { cost, amount, intendedCountryOfDestination, margin, svc, ...rest } =
      values;
    const formattedValues = {
      ...rest,
      serviceName: "Visa",
      leadId,
      operationOfficer,
      intendedCountryOfDestination: intendedCountryOfDestination.value,
      invoiceAttachment: files.invoiceAttachment?.base64Content
        ? {
            documentName: files.invoiceAttachment.documentName,
            documentExtension: files.invoiceAttachment.documentExtension,
            base64Content: files.invoiceAttachment.base64Content,
            uploadedBy: email,
          }
        : null,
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
              initialValues={serviceVisaValues}
              onSubmit={handleSubmit}
              validationSchema={serviceVisaValidationSchema}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleSubmit,
                handleBlur,
                isValid,
                dirty,
                resetForm,
                setValues,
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
                      name="intendedDurationOfStay"
                      label="Intended Duration of Stay"
                      onChange={handleChange}
                      value={values.intendedDurationOfStay}
                      onBlur={handleBlur}
                      error={
                        errors?.intendedDurationOfStay &&
                        touched?.intendedDurationOfStay &&
                        errors?.intendedDurationOfStay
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
                      name="purposeOfTraveling"
                      label="Purpose of Traveling"
                      onChange={handleChange}
                      value={values.purposeOfTraveling}
                      onBlur={handleBlur}
                      error={
                        errors?.purposeOfTraveling &&
                        touched?.purposeOfTraveling &&
                        errors?.purposeOfTraveling
                      }
                    />
                    <AuthInput
                      optional
                      name="employmentStatus"
                      label="Employment Status"
                      onChange={handleChange}
                      value={values.employmentStatus}
                      onBlur={handleBlur}
                      error={
                        errors?.employmentStatus &&
                        touched?.employmentStatus &&
                        errors?.employmentStatus
                      }
                    />

                    <AuthInput
                      optional
                      name="priorTravelExperience"
                      label="Prior Travel Experience"
                      onChange={handleChange}
                      value={values.priorTravelExperience}
                      onBlur={handleBlur}
                      error={
                        errors?.priorTravelExperience &&
                        touched?.priorTravelExperience &&
                        errors?.priorTravelExperience
                      }
                    />

                    <AuthInput
                      optional
                      name="haveYouPreviouslyBeenDenied"
                      label="Have You Previously Been Denied"
                      onChange={handleChange}
                      value={values.haveYouPreviouslyBeenDenied}
                      onBlur={handleBlur}
                      error={
                        errors?.haveYouPreviouslyBeenDenied &&
                        touched?.haveYouPreviouslyBeenDenied &&
                        errors?.haveYouPreviouslyBeenDenied
                      }
                    />

                    <Upload
                      height="60px"
                      id="invoiceAttachment"
                      ref={invoiceAttachment}
                      onClick={() => handleRemove("invoiceAttachment")}
                      onChange={(e) =>
                        handleUploadChange(e, {
                          name: "invoiceAttachment",
                        })
                      }
                      name={files?.invoiceAttachment?.documentName}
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
                        isDisabled={!isValid || !dirty || isDisabled}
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

export default AddVisa;

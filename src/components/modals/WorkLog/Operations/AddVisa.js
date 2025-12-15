import { React, useState, useRef, useEffect } from "react";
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
import { AuthInput } from "../../../common/Inputs";
import { SelectInput } from "../../../common/Inputs";
import { Formik, Form } from "formik";
import { useBreakpointValue } from "@chakra-ui/react";
import { visaValues, visaValidationSchema } from "../../../../utils/validation";
import { convertToBase64, getAssetType } from "../../../../utils/helpers";
import Upload from "../../../common/Upload";
import {
  useGetCountries,
  useGetUser,
} from "../../../../services/query/account";
import useCustomToast from "../../../../utils/notifications";
import { useCreateVisa } from "../../../../services/query/workLog";
import { useGetStaff } from "../../../../services/query/account";
import { getUserIdFromToken } from "../../../../utils/jwtEmail";
import {
  useGetClientByRelationshipOfficer,
  useGetClients,
} from "../../../../services/query/client";

const AddVisa = ({ isOpen, onClose, refetch }) => {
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

  const employmentStatusOptions = ["Employed", "Unemployed", "Others"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));

  const invoiceOptions = ["Invoiced", "Not-Invoiced"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));

  const deniedOptions = ["Yes", "No"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));

  const travelExperienceOptions = ["Yes", "No"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));

  const [files, setFiles] = useState({
    invoiceAttachment: {},
  });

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
  const invoiceAttachment = useRef(null);

  const handleRemove = (nameToRemove) => {
    setFiles((prevFiles) => ({
      ...prevFiles,
      [nameToRemove]: {},
    }));
  };

  const { mutate, isLoading } = useCreateVisa({
    onSuccess: (res) => {
      refetch();
      successToast(res?.message);
      onClose();
      setFiles({
        invoiceAttachment: {},
      });
      if (invoiceAttachment.current) invoiceAttachment.current.value = null;
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = (values, { resetForm }) => {
    const uploadedBy = values.staffName || "system";
    const clientId = values?.clientName?.value;
    const { clientName, beneficiaryNumber, staffName, status, ...rest } =
      values;
    const formatedData = {
      ...rest,
      clientId,
      beneficiaryNumber: String(values?.beneficiaryNumber),
      operationOfficerId: getStaff?.data?.id,
      priorTravelExperience: values?.priorTravelExperience?.label,
      invoice: values.invoice?.label,
      haveYouPreviouslyBeenDenied: values?.haveYouPreviouslyBeenDenied?.label,
      intendedCountryOfDestination: values.intendedCountryOfDestination?.label,
      employmentStatus: values.employmentStatus?.label,
      invoiceAttachment: files.invoiceAttachment?.base64Content
        ? {
            documentName: files.invoiceAttachment.documentName,
            documentExtension: files.invoiceAttachment.documentExtension,
            base64Content: files.invoiceAttachment.base64Content,
            uploadedBy,
          }
        : null,
    };
    mutate(formatedData, { resetForm });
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
            <Box
              fontSize="18px"
              color="#090C02"
              my={{ base: "0px", md: "20px" }}
              borderBottom="1px solid #E4E6E8"
            >
              <Text py="5px">Input Activity</Text>
            </Box>
            <Formik
              initialValues={visaValues}
              onSubmit={handleSubmit}
              validationSchema={visaValidationSchema}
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
                <Form onSubmit={handleSubmit}>
                  <Flex flexDir="column" gap="13px">
                    {/* <AuthInput
                      optional
                      name="staffName"
                      label="Staff Name"
                      onChange={handleChange}
                      value={getStaff?.data?.name}
                      onBlur={handleBlur}
                      error={
                        errors?.staffName &&
                        touched?.staffName &&
                        errors?.staffName
                      }
                      isReadOnly
                    /> */}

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
                      name="source"
                      label="Source"
                      onChange={handleChange}
                      value={values.source}
                      onBlur={handleBlur}
                      error={
                        errors?.source && touched?.source && errors?.source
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
                      name="beneficiaryNumber"
                      label="Beneficiary Phone Number"
                      type="number"
                      onChange={handleChange}
                      value={values.beneficiaryNumber}
                      onBlur={handleBlur}
                      error={
                        errors?.beneficiaryNumber &&
                        touched?.beneficiaryNumber &&
                        errors?.beneficiaryNumber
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
                      arrow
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
                      name="turnaroundTime"
                      label="Turnaround Time"
                      onChange={handleChange}
                      value={values.turnaroundTime}
                      onBlur={handleBlur}
                      error={
                        errors?.turnaroundTime &&
                        touched?.turnaroundTime &&
                        errors?.turnaroundTime
                      }
                    />

                    <Box pos="relative">
                      <SelectInput
                        opt
                        arrow
                        label="Employment Status"
                        options={employmentStatusOptions}
                        value={values.employmentStatus}
                        onChange={(selectedOption) =>
                          setValues({
                            ...values,
                            employmentStatus: selectedOption,
                          })
                        }
                      />
                    </Box>

                    {/* <AuthInput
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
                    /> */}

                    <Box pos="relative">
                      <SelectInput
                        opt
                        arrow
                        label="Prior Travel Experience"
                        options={travelExperienceOptions}
                        value={values.priorTravelExperience}
                        onChange={(selectedOption) =>
                          setValues({
                            ...values,
                            priorTravelExperience: selectedOption,
                          })
                        }
                      />
                    </Box>

                    <AuthInput
                      optional
                      name="statusOfExecution"
                      label="Status of Execution (Stage)"
                      onChange={handleChange}
                      value={values.statusOfExecution}
                      onBlur={handleBlur}
                      error={
                        errors?.statusOfExecution &&
                        touched?.statusOfExecution &&
                        errors?.statusOfExecution
                      }
                    />

                    <Box pos="relative">
                      <SelectInput
                        opt
                        arrow
                        label="Have You Previously Been Denied"
                        options={deniedOptions}
                        value={values.haveYouPreviouslyBeenDenied}
                        onChange={(selectedOption) =>
                          setValues({
                            ...values,
                            haveYouPreviouslyBeenDenied: selectedOption,
                          })
                        }
                      />
                    </Box>
                    <Box pos="relative">
                      <SelectInput
                        opt
                        arrow
                        label="Invoice"
                        options={invoiceOptions}
                        value={values.invoice}
                        onChange={(selectedOption) =>
                          setValues({
                            ...values,
                            invoice: selectedOption,
                          })
                        }
                      />
                    </Box>

                    <Box mt={{ base: "", md: "15px" }}>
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
                        isDisabled={!isValid || !dirty || isDisabled}
                        isLoading={isLoading}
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

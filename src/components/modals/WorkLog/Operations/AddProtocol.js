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
  Switch,
} from "@chakra-ui/react";
import { AuthInput, SelectInput } from "../../../common/Inputs";
import { Formik, Form } from "formik";
import DateInput from "../../../common/DateInput";
import TimeInput from "../../../common/TimeInput";
import Upload from "../../../common/Upload";
import { getUserIdFromToken } from "../../../../utils/jwtEmail";
import { useBreakpointValue } from "@chakra-ui/react";
import {
  formatTime,
  formatToTimestamp,
  convertTime,
} from "../../../../utils/helpers";
import { convertToBase64, getAssetType } from "../../../../utils/helpers";
import {
  protocolValues,
  protocolValidationSchema,
} from "../../../../utils/validation";
import useCustomToast from "../../../../utils/notifications";
import { useCreateProtocol } from "../../../../services/query/workLog";
import { useGetStaff, useGetUser } from "../../../../services/query/account";
import { useGetClientByRelationshipOfficer, useGetClients, useGetLeadByRelationshipOfficer, useGetLeads } from "../../../../services/query/client";

const AddProtocol = ({ isOpen, refetch, onClose }) => {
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

  const { errorToast, successToast } = useCustomToast();
  const [files, setFiles] = useState({
    documentAttachment: {},
  });

  const { mutate, isLoading } = useCreateProtocol({
    onSuccess: (res) => {
      refetch();
      successToast(res?.message);
      setFiles({
        documentAttachment: {},
      });
      if (documentAttachment.current) documentAttachment.current.value = null;
      onClose();
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const isDisabled = !files.documentAttachment?.base64Content;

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
  const documentAttachment = useRef(null);

  const handleRemove = (nameToRemove) => {
    setFiles((prevFiles) => ({
      ...prevFiles,
      [nameToRemove]: {},
    }));
  };

  const handleSubmit = (values, { resetForm }) => {
    const uploadedBy = values.staffName || "system";
    const clientId = values?.clientName?.value;
    const {
      operationOfficer,
      clientName,
      status,
      beneficiaryPhoneNumber,
      ...rest
    } = values;
    const formattedValues = {
      ...rest,
      clientId,
      operationOfficerId: getStaff?.data?.id,
      beneficiaryPhoneNumber: String(values?.beneficiaryPhoneNumber),
      documentAttachment: files.documentAttachment?.base64Content
        ? {
            documentName: files.documentAttachment.documentName,
            documentExtension: files.documentAttachment.documentExtension,
            base64Content: files.documentAttachment.base64Content,
            uploadedBy,
          }
        : null,
      dateOfFlight: formatToTimestamp(values.dateOfFlight),
      timeOfFlight: convertTime(formatTime(values.timeOfFlight)),
      reminderDate:
        values.setReminderNotification == false
          ? ""
          : formatToTimestamp(values.reminderDate),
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
              initialValues={protocolValues}
              validationSchema={protocolValidationSchema}
              onSubmit={handleSubmit}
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
                resetForm,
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
                        label="Phone Number"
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
                        name="destination"
                        label="Destination"
                        onChange={handleChange}
                        value={values.destination}
                        onBlur={handleBlur}
                        error={
                          errors?.destination &&
                          touched?.destination &&
                          errors?.destination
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

                      <Box mt={{ base: "", md: "15px" }}>
                        <Upload
                          height="60px"
                          id="documentAttachment"
                          ref={documentAttachment}
                          onClick={() => handleRemove("documentAttachment")}
                          onChange={(e) =>
                            handleUploadChange(e, {
                              name: "documentAttachment",
                            })
                          }
                          name={files?.documentAttachment?.documentName}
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
                </Flex>
              )}
            </Formik>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default AddProtocol;

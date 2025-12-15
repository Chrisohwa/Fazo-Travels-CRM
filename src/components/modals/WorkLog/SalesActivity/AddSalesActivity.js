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
import { AuthInput, SelectInput } from "../../../common/Inputs";
import { useBreakpointValue } from "@chakra-ui/react";
import { Formik, Form } from "formik";
import { convertToBase64, getAssetType } from "../../../../utils/helpers";
import {
  salesActivityInputValidationSchema,
  salesActivityInputValues,
} from "../../../../utils/validation";
import useCustomToast from "../../../../utils/notifications";
import { useCreateSales } from "../../../../services/query/workLog";
import Upload from "../../../common/Upload";
import { getUserIdFromToken } from "../../../../utils/jwtEmail";
import { useGetStaff, useGetUser } from "../../../../services/query/account";
import {
  useGetAllProduct,
  useGetAllStrategy,
  useGetClientByRelationshipOfficer,
  useGetClients,
  useGetLeadByRelationshipOfficer,
  useGetLeads,
} from "../../../../services/query/client";

const AddSalesActivity = ({ isOpen, onClose, refetch }) => {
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

  const [files, setFiles] = useState({
    proofOfPaymentAttachment: {},
    paymentInvoiceAttachment: {},
  });
  const isDisabled =
    !files.proofOfPaymentAttachment?.base64Content ||
    !files.paymentInvoiceAttachment?.base64Content;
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

  const proofOfPaymentAttachment = useRef(null);
  const paymentInvoiceAttachment = useRef(null);

  const handleRemove = (nameToRemove) => {
    setFiles((prevFiles) => ({
      ...prevFiles,
      [nameToRemove]: {},
    }));
  };

  const { mutate, isLoading } = useCreateSales({
    onSuccess: (res) => {
      refetch();
      successToast(res?.message);
      setFiles({
        proofOfPaymentAttachment: {},
        paymentInvoiceAttachment: {},
      });
      if (proofOfPaymentAttachment.current)
        proofOfPaymentAttachment.current.value = null;
      if (paymentInvoiceAttachment.current)
        paymentInvoiceAttachment.current.value = null;
      onClose();
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const { data: strategy, isLoading: strategyLoading } = useGetAllStrategy(
    10,
    1
  );
  const { data: product, isLoading: productLoading } = useGetAllProduct(10, 1);

  const strategyOptions = strategy?.data?.map((item) => ({
    value: item.id,
    label: item.strategy,
  }));

  const productOptions = product?.data?.map((item) => ({
    value: item?.id,
    label: item?.product,
  }));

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
    const uploadedBy = values.staffName || "system";
    const {
      staffName,
      staffId,
      strategyAdoptedId,
      // productId,
      onboardingStatus,
      strategyAdopted,
      product,
      companyIndividualId,
      proofOfPaymentAttachment,
      paymentInvoiceAttachment,
      ...rest
    } = values;
    const formattedValues = {
      ...rest,
      product: values?.product.label,
      companyIndividualId: companyIndividualId?.value,
      staffId: getStaff?.data?.id,
      // productId: values?.product?.value,
      strategyAdoptedId: values?.strategyAdopted?.value,
      proofOfPaymentAttachment: files.proofOfPaymentAttachment?.base64Content
        ? {
            documentName: files.proofOfPaymentAttachment.documentName,
            documentExtension: files.proofOfPaymentAttachment.documentExtension,
            base64Content: files.proofOfPaymentAttachment.base64Content,
            uploadedBy,
          }
        : null,
      paymentInvoiceAttachment: files.paymentInvoiceAttachment?.base64Content
        ? {
            documentName: files.paymentInvoiceAttachment.documentName,
            documentExtension: files.paymentInvoiceAttachment.documentExtension,
            base64Content: files.paymentInvoiceAttachment.base64Content,
            uploadedBy,
          }
        : null,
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
              initialValues={salesActivityInputValues}
              validationSchema={salesActivityInputValidationSchema}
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
                      <AuthInput
                        optional
                        name="staffName"
                        label="Staff Name "
                        onChange={handleChange}
                        value={getStaff?.data?.name}
                        onBlur={handleBlur}
                        error={
                          errors?.staffName &&
                          touched?.staffName &&
                          errors?.staffName
                        }
                        isReadOnly
                      />

                      {/* <AuthInput
                        optional
                        name="product"
                        label="Product"
                        onChange={handleChange}
                        value={values.product}
                        onBlur={handleBlur}
                        error={
                          errors?.product && touched?.product && errors?.product
                        }
                      /> */}

                      <Box pos="relative">
                        <SelectInput
                          opt
                          arrow
                          label="Product"
                          options={productOptions}
                          value={values?.product}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              product: selectedOption,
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

                      {/* <AuthInput
                        optional
                        name="strategyAdopted"
                        label="Strategy Adopted"
                        onChange={handleChange}
                        value={values.strategyAdopted}
                        onBlur={handleBlur}
                        error={
                          errors?.strategyAdopted &&
                          touched?.strategyAdopted &&
                          errors?.strategyAdopted
                        }
                      /> */}

                      <Box pos="relative">
                        <SelectInput
                          opt
                          arrow
                          label="Strategy Adopted"
                          options={strategyOptions}
                          value={values?.strategyAdopted}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              strategyAdopted: selectedOption,
                            })
                          }
                        />
                      </Box>

                      {/* <AuthInput
                        optional
                        name="companyIndividual"
                        label="Company/Individual"
                        onChange={handleChange}
                        value={values.companyIndividual}
                        onBlur={handleBlur}
                        error={
                          errors?.companyIndividual &&
                          touched?.companyIndividual &&
                          errors?.companyIndividual
                        }
                      /> */}

                      <Box pos="relative">
                        <SelectInput
                          opt
                          arrow
                          label="Company/Individual"
                          isLoading={loading}
                          options={clientOptions}
                          value={values.companyIndividualId}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              companyIndividualId: selectedOption,
                            })
                          }
                        />
                      </Box>

                      {/* <AuthInput
                        optional
                        name="onboardingStatus"
                        label="Onboarding Status"
                        onChange={handleChange}
                        value={values.onboardingStatus}
                        onBlur={handleBlur}
                        error={
                          errors?.onboardingStatus &&
                          touched?.onboardingStatus &&
                          errors?.onboardingStatus
                        }
                      /> */}

                      <AuthInput
                        optional
                        name="capacity"
                        label="Capacity of the Company/Individual/Affiliate?"
                        onChange={handleChange}
                        value={values.capacity}
                        onBlur={handleBlur}
                        error={
                          errors?.capacity &&
                          touched?.capacity &&
                          errors?.capacity
                        }
                      />

                      <AuthInput
                        optional
                        name="variance"
                        label="Variance?"
                        onChange={handleChange}
                        value={values.variance}
                        onBlur={handleBlur}
                        error={
                          errors?.variance &&
                          touched?.variance &&
                          errors?.variance
                        }
                      />

                      <AuthInput
                        optional
                        name="reasonForVariance"
                        label="Reason for Variance?"
                        onChange={handleChange}
                        value={values.reasonForVariance}
                        onBlur={handleBlur}
                        error={
                          errors?.reasonForVariance &&
                          touched?.reasonForVariance &&
                          errors?.reasonForVariance
                        }
                      />

                      <AuthInput
                        optional
                        name="discussed"
                        label="Discussed"
                        onChange={handleChange}
                        value={values.discussed}
                        onBlur={handleBlur}
                        error={
                          errors?.discussed &&
                          touched?.discussed &&
                          errors?.discussed
                        }
                      />

                      <Flex
                        flexDir="column"
                        gap="15px"
                        mt={{ base: "", md: "15px" }}
                      >
                        <Upload
                          height="60px"
                          label="Proof Of Payment"
                          id="proofOfPaymentAttachment"
                          ref={proofOfPaymentAttachment}
                          onClick={() =>
                            handleRemove("proofOfPaymentAttachment")
                          }
                          onChange={(e) =>
                            handleUploadChange(e, {
                              name: "proofOfPaymentAttachment",
                            })
                          }
                          name={files?.proofOfPaymentAttachment?.documentName}
                        />
                        <Upload
                          height="60px"
                          label="Payment Invoice"
                          id="paymentInvoiceAttachment"
                          ref={paymentInvoiceAttachment}
                          onClick={() =>
                            handleRemove("paymentInvoiceAttachment")
                          }
                          onChange={(e) =>
                            handleUploadChange(e, {
                              name: "paymentInvoiceAttachment",
                            })
                          }
                          name={files?.paymentInvoiceAttachment?.documentName}
                        />
                      </Flex>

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

export default AddSalesActivity;

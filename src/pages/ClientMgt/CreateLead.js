import { React, useState } from "react";
import { Box, Button, Flex, Grid, Text } from "@chakra-ui/react";
import { Form, Formik } from "formik";
import { CustomInput, SelectInput } from "../../components/common/Inputs";
import { leadValues, validLeadSchema } from "../../utils/validation";
import {
  useAddLead,
  useGetAllProduct,
  useGetAllStrategy,
} from "../../services/query/client";
import useCustomToast from "../../utils/notifications";
import { useNavigate } from "react-router-dom";
import { PRIVATE_PATHS } from "../../routes/constants";
import { QueryClient, useQueryClient } from "react-query";
import { getUserIdFromToken } from "../../utils/jwtEmail";
import { useGetStaff } from "../../services/query/account";

const CreateLead = () => {
  const { data: strategy, isLoading: strategyLoading } = useGetAllStrategy(
    10,
    1
  );
  const { data: product, isLoading: productLoading } = useGetAllProduct(10, 1);

  const strategyOptions = strategy?.data?.map((item) => ({
    value: item.id,
    label: item.strategy,
  }));

  const productsOptions = product?.data?.map((item) => ({
    value: item?.id,
    label: item?.product,
  }));
  const typeOptions = ["Company", "Individual", "Affiliate"]?.map(
    (item, i) => ({
      value: Number(i) + 1,
      label: item,
    })
  );
  // const onboardingStatusOptions = ["Pending", "Completed"]?.map((item, i) => ({
  //   value: Number(i) + 1,
  //   label: item,
  // }));

  const userId = getUserIdFromToken();
  const { data: getStaff, isLoading: isGetting } = useGetStaff(userId, {
    refetchOnWindowFocus: true,
  });

  const queryClient = useQueryClient();
  const { errorToast, successToast } = useCustomToast();
  const [show, setShow] = useState(null);
  const navigate = useNavigate();
  const { mutate, isLoading } = useAddLead({
    onSuccess: (res) => {
      successToast(res?.message);
      queryClient.invalidateQueries("addLead");
      navigate(PRIVATE_PATHS.CLIENT_MGT_LEADS);
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });
  const parseToNumber = (val) =>
    val ? Number(val.toString().replace(/,/g, "")) : 0;
  const handleSubmit = (values, { resetForm }) => {
    const relationshipOfficerId = getStaff?.data?.id;

    const {
      relationshipOfficer,
      clientNumber,
      probableProduct,
      onboardingStatus,
      strategyAdopted,
      svc,
      ...rest
    } = values;

    const formattedValues = {
      ...rest,
      relationshipOfficerId,
      clientNumber: clientNumber?.toString() ?? "",
      type: values.type?.value,
      probableProductId: probableProduct?.value,
      strategyAdoptedId: strategyAdopted?.value,
      svc: parseToNumber(values?.svc) || 0,
    };

    mutate(formattedValues, { resetForm });
  };

  return (
    <Box
      border="1px solid #E4E6E8"
      w={{ base: "100%", md: "80%" }}
      borderRadius="16px"
      p="24px 28px"
    >
      <Text
        pb="10px"
        borderBottom="1px solid #E4E6E8"
        color="#090C02"
        fontSize="15px"
        fontWeight={600}
      >
        Lead
      </Text>

      <Formik
        onSubmit={handleSubmit}
        initialValues={leadValues}
        validationSchema={validLeadSchema}
      >
        {({
          values,
          setValues,
          errors,
          touched,
          handleChange,
          handleSubmit,
          handleBlur,
          isValid,
          dirty,
        }) => (
          <Form onSubmit={handleSubmit}>
            <Grid
              templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)" }}
              alignContent="center"
              gap="16px"
              mt="24px"
            >
              <CustomInput
                optional
                label="Relationship Officer"
                name="relationshipOfficer"
                value={getStaff?.data?.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.relationshipOfficer &&
                  touched?.relationshipOfficer &&
                  errors?.relationshipOfficer
                }
                isReadOnly
              />

              {/* <CustomInput
                optional
                label="Strategy Adopted"
                name="strategyAdopted"
                value={values?.strategyAdopted}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.strategyAdopted &&
                  touched?.strategyAdopted &&
                  errors?.strategyAdopted
                }
              /> */}

              <Box pos="relative">
                <SelectInput
                  label="Strategy Adopted"
                  opt
                  arrow
                  options={strategyOptions}
                  value={values.strategyAdopted}
                  onChange={(selectedOption) =>
                    setValues({ ...values, strategyAdopted: selectedOption })
                  }
                />
              </Box>

              <CustomInput
                optional
                label="Client Name"
                name="clientName"
                value={values?.clientName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.clientName &&
                  touched?.clientName &&
                  errors?.clientName
                }
              />

              <CustomInput
                optional
                label="Source"
                name="source"
                value={values?.source}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors?.source && touched?.source && errors?.source}
              />

              <CustomInput
                optional
                label="Client Email"
                type="email"
                name="clientEmail"
                value={values?.clientEmail}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.clientEmail &&
                  touched?.clientEmail &&
                  errors?.clientEmail
                }
              />

              {/* <Box pos="relative">
                <SelectInput
                  label="Onboarding Status"
                  opt
                  arrow
                  options={onboardingStatusOptions}
                  value={values.onboardingStatus}
                  onChange={(selectedOption) =>
                    setValues({ ...values, onboardingStatus: selectedOption })
                  }
                />
              </Box> */}

              <CustomInput
                optional
                label="Client Number"
                name="clientNumber"
                type="number"
                value={values?.clientNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.clientNumber &&
                  touched?.clientNumber &&
                  errors?.clientNumber
                }
              />

              <CustomInput
                optional
                label="Capacity of the Company/Individual/Affiliate?"
                name="capacity"
                value={values?.capacity}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.capacity && touched?.capacity && errors?.capacity
                }
              />

              <Box pos="relative">
                <SelectInput
                  label="Probable Product"
                  opt
                  arrow
                  options={productsOptions}
                  value={values.probableProduct}
                  onChange={(selectedOption) =>
                    setValues({ ...values, probableProduct: selectedOption })
                  }
                />
              </Box>

              <CustomInput
                optional
                label="Discussed"
                name="discussed"
                value={values?.discussed}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.discussed && touched?.discussed && errors?.discussed
                }
              />

              <Box pos="relative">
                <SelectInput
                  label="Company/Individual"
                  opt
                  arrow
                  options={typeOptions}
                  value={values.type}
                  onChange={(selectedOption) =>
                    setValues({ ...values, type: selectedOption })
                  }
                />
              </Box>

              <Box>
                {values?.type?.label !== "Individual" &&
                  values?.type?.label && (
                    <CustomInput
                      optional
                      label="SVC"
                      name="svc"
                      type="number"
                      value={values?.svc}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={errors?.svc && touched?.svc && errors?.svc}
                    />
                  )}
              </Box>
            </Grid>

            <Flex align="center" mt="30px" gap="15px" w="50%">
              <Button
                borderRadius="4px"
                mt="4px"
                onClick={() => navigate(-1)}
                variant="tertiary"
                fontWeight={600}
                w="full"
                h="47px"
              >
                Cancel
              </Button>
              <Button
                borderRadius="4px"
                mt="4px"
                isDisabled={!isValid || !dirty}
                type="submit"
                isLoading={isLoading}
                fontWeight={600}
                w="full"
                h="47px"
              >
                Continue
              </Button>
            </Flex>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default CreateLead;

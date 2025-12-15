import {React, useEffect} from "react";
import { Box, Button, Flex, Grid, Text } from "@chakra-ui/react";
import { Form, Formik } from "formik";
import { CustomInput, SelectInput } from "../../components/common/Inputs";
import { accountValidationSchema, accountValues } from "../../utils/validation";
import useCustomToast from "../../utils/notifications";
import { useNavigate } from "react-router-dom";
import { PRIVATE_PATHS } from "../../routes/constants";
import { useCreateAccount, useGetBanks } from "../../services/query/acctMgt";
import { getUserIdFromToken } from "../../utils/jwtEmail";
import { useGetAllStaffs, useGetStaff, useGetUser } from "../../services/query/account";
import {
  formatDate,
  formatNumberWithCommas,
  formatToTimestamp,
  getNumber,
} from "../../utils/helpers";
import { useGetClientByRelationshipOfficer, useGetClients, useGetLeadByRelationshipOfficer, useGetLeads } from "../../services/query/client";
import DateInput from "../../components/common/DateInput";

const CreateAccount = () => {
  const userId = getUserIdFromToken();
  const { data: getStaff, isLoading: isGetStaff } = useGetStaff(userId, {
    refetchOnWindowFocus: true,
  });

  const { data: allStaffs, isLoading: isGetAllStaff } = useGetAllStaffs(
    10,
    1,
    "",
    {
      refetchOnWindowFocus: true,
    }
  );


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

  const staffOptions = allStaffs?.data?.map((item, i) => ({
    value: item?.id,
    label: item?.name,
  }));

  const { data: banks, isLoading: isBank } = useGetBanks();
  const bankOptions = banks?.data
    ?.map((item, i) => ({
      value: item?.code,
      label: item?.name,
    }))
    ?.sort((a, b) => a.label.localeCompare(b.label));

  const streamsOptions = [
    "Int'l Ticket",
    "Visa",
    "Accomodation",
    "Others",
  ]?.map((item, i) => ({
    value: Number(i) + 1,
    label: item,
  }));

  const { errorToast, successToast } = useCustomToast();
  const navigate = useNavigate();
  const { mutate, isLoading } = useCreateAccount({
    onSuccess: (res) => {
      successToast(res?.message);
      navigate(PRIVATE_PATHS.ACC_MGT);
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });
  const parseToNumber = (val) =>
    val ? Number(val.toString().replace(/,/g, "")) : 0;
  const handleSubmit = (values) => {
    const relationshipOfficerId = values?.relationshipOfficer?.value;
    const operationOfficerId = getStaff?.data?.id;
    const {
      streams,
      bank,
      date,
      transactionAmount,
      amountRemitted,
      revenueCommision,
      operationOfficer,
      relationshipOfficer,
      companyId,
      company,
      ...rest
    } = values;
    const formattedValues = {
      ...rest,
      transactionAmount: parseToNumber(values?.transactionAmount),
      amountRemitted: parseToNumber(values.amountRemitted),
      revenueCommission: parseToNumber(values.revenueCommision),
      streams: values?.streams?.label,
      bank: values?.bank?.label,
      operationOfficerId,
      relationshipOfficerId,
      companyId: values?.company?.value,
    };
    mutate(formattedValues);
  };

  return (
    <Box border="1px solid #E4E6E8" w="full" borderRadius="16px" p="24px 28px">
      <Text
        pb="10px"
        borderBottom="1px solid #E4E6E8"
        color="#090C02"
        fontSize="15px"
        fontWeight={600}
      >
        Add Account Details
      </Text>

      <Formik
        onSubmit={handleSubmit}
        initialValues={accountValues}
        validationSchema={accountValidationSchema}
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
              {/* <CustomInput
                isLoading={isLoading}
                optional
                type="date"
                label="Date"
                name="date"
                value={values?.date}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors?.date && touched?.date && errors?.date}
              /> */}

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
                  onChange={(date) => setValues({ ...values, date: date })}
                />
              </Box>

              <CustomInput
                isLoading={isGetStaff}
                optional
                label="Operation Officer"
                name="operationOfficer"
                value={getStaff?.data?.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.operationOfficer &&
                  touched?.operationOfficer &&
                  errors?.operationOfficer
                }
                isReadOnly
              />

              <Box pos="relative">
                <SelectInput
                  label="Streams"
                  opt
                  arrow
                  options={streamsOptions}
                  value={values.streams}
                  onChange={(selectedOption) =>
                    setValues({ ...values, streams: selectedOption })
                  }
                  onBlur={handleBlur}
                  error={errors?.streams && touched?.streams && errors?.streams}
                />
              </Box>

              {/* <CustomInput
                isLoading={isLoading}
                optional
                label="Company"
                name="company"
                value={values?.company}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors?.company && touched?.company && errors?.company}
              /> */}

              <Box pos="relative">
                <SelectInput
                  label="Company"
                  opt
                  arrow
                  isLoading={loading}
                  options={clientOptions}
                  value={values.company}
                  onChange={(selectedOption) =>
                    setValues({ ...values, company: selectedOption })
                  }
                  onBlur={handleBlur}
                />
              </Box>
              {/* <CustomInput
                isLoading={isLoading}
                optional
                label="Relationship Officer"
                name="relationshipOfficer"
                value={values?.relationshipOfficer}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.relationshipOfficer &&
                  touched?.relationshipOfficer &&
                  errors?.relationshipOfficer
                }
              /> */}

              <Box pos="relative">
                <SelectInput
                  label="Relationship Officer"
                  opt
                  arrow
                  isLoading={isGetStaff}
                  options={staffOptions}
                  value={values?.relationshipOfficer}
                  onChange={(selectedOption) =>
                    setValues({
                      ...values,
                      relationshipOfficer: selectedOption,
                    })
                  }
                  onBlur={handleBlur}
                  error={
                    errors?.relationshipOfficer &&
                    touched?.relationshipOfficer &&
                    errors?.relationshipOfficer
                  }
                />
              </Box>

              <CustomInput
                optional
                name="transactionAmount"
                type="text"
                label="Transaction Amount"
                onChange={(e) => {
                  let numStr = getNumber(e.target.value);

                  const formattedValue = numStr
                    ? formatNumberWithCommas(numStr)
                    : "";

                  setValues({
                    ...values,
                    transactionAmount: formattedValue,
                  });
                }}
                value={values.transactionAmount}
                onBlur={handleBlur}
                error={
                  errors?.transactionAmount &&
                  touched?.transactionAmount &&
                  errors?.transactionAmount
                }
              />

              <CustomInput
                optional
                name="amountRemitted"
                type="text"
                label="Amount Remitted"
                onChange={(e) => {
                  let numStr = getNumber(e.target.value);

                  const formattedValue = numStr
                    ? formatNumberWithCommas(numStr)
                    : "";

                  setValues({
                    ...values,
                    amountRemitted: formattedValue,
                  });
                }}
                value={values.amountRemitted}
                onBlur={handleBlur}
                error={
                  errors?.amountRemitted &&
                  touched?.amountRemitted &&
                  errors?.amountRemitted
                }
              />

              <CustomInput
                optional
                name="revenueCommision"
                type="text"
                label="Revenue Commision"
                onChange={(e) => {
                  let numStr = getNumber(e.target.value);

                  const formattedValue = numStr
                    ? formatNumberWithCommas(numStr)
                    : "";

                  setValues({
                    ...values,
                    revenueCommision: formattedValue,
                  });
                }}
                value={values.revenueCommision}
                onBlur={handleBlur}
                error={
                  errors?.revenueCommision &&
                  touched?.revenueCommision &&
                  errors?.revenueCommision
                }
              />
              <CustomInput
                optional
                name="revenueAfterTax"
                type="text"
                label="Revenue After Tax"
                onChange={(e) => {
                  let numStr = getNumber(e.target.value);

                  const formattedValue = numStr
                    ? formatNumberWithCommas(numStr)
                    : "";

                  setValues({
                    ...values,
                    revenueAfterTax: formattedValue,
                  });
                }}
                value={values.revenueAfterTax}
                onBlur={handleBlur}
                error={
                  errors?.revenueAfterTax &&
                  touched?.revenueAfterTax &&
                  errors?.revenueAfterTax
                }
              />

              <Box pos="relative">
                <SelectInput
                  label="Bank"
                  opt
                  arrow
                  isLoading={isBank}
                  options={bankOptions}
                  value={values.bank}
                  onChange={(selectedOption) =>
                    setValues({ ...values, bank: selectedOption })
                  }
                  onBlur={handleBlur}
                  error={errors?.bank && touched?.bank && errors?.bank}
                />
              </Box>

              <Flex align="center" mt="30px" gap="15px">
                <Button
                  borderRadius="4px"
                  mt="4px"
                  onClick={() => navigate(PRIVATE_PATHS.ACC_MGT)}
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
            </Grid>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default CreateAccount;

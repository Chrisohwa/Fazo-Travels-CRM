import React, { useEffect, useState } from "react";
import { Box, Button, Flex, Grid, Text } from "@chakra-ui/react";
import GoBack from "../../components/common/GoBackTab";
import { CustomInput, SelectInput } from "../../components/common/Inputs";
import { PRIVATE_PATHS } from "../../routes/constants";
import { useNavigate, useParams } from "react-router-dom";
import useCustomToast from "../../utils/notifications";
import {
  useGetAccount,
  useGetBanks,
  useGetUser,
  useUpdateAccount,
} from "../../services/query/acctMgt";
import { useGetAllStaffs, useGetStaff } from "../../services/query/account";
import { getUserIdFromToken } from "../../utils/jwtEmail";
import {
  formatNumberWithCommas,
  formatToShortDate,
  getNumber,
} from "../../utils/helpers";
import { useGetClientByRelationshipOfficer, useGetClients } from "../../services/query/client";

const AccMgtDetails = () => {
  const { id } = useParams();
  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const isSuperAdmin = userData?.data?.role === "SuperAdmin";
  
  const {
    data,
    isLoading: isGetting,
    refetch,
  } = useGetAccount(id, {
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    refetch();
  }, []);

  const { data: getStaff, isLoading: isGetStaff } = useGetStaff(userId, {
    refetchOnWindowFocus: true,
  });

  const streamsOptions = [
    "Int'l Ticket",
    "Visa",
    "Accomodation",
    "Others",
  ]?.map((item, i) => ({
    value: Number(i) + 1,
    label: item,
  }));

  const { data: banks, isLoading: isBank } = useGetBanks();

  const bankOptions =
    banks?.data
      ?.map((item, i) => ({
        value: item?.name,
        label: item?.name,
      }))
      ?.sort((a, b) => a.label.localeCompare(b.label)) || [];

  const { data: allStaffs, isLoading: isGetAllStaff } = useGetAllStaffs(
    10,
    1,
    "",
    {
      refetchOnWindowFocus: true,
    }
  );


  const {
    data: client,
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

  const mainData = isSuperAdmin ? allClients : client;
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

  // Initialize state with empty values that will be populated when data loads
  const [values, setValues] = useState({
    creationDate: "",
    streams: "",
    company: null,
    relationshipOfficer: null,
    transactionAmount: "",
    amountRemitted: "",
    revenueCommission: "",
    revenueAfterTax: "",
    bank: null,
    operationOfficer: "",
  });

  useEffect(() => {
    if (data?.data && clientOptions && staffOptions && bankOptions) {
      const accountData = data?.data;
      setValues((prev) => ({
        ...accountData,
        creationDate: accountData?.creationDate || prev.creationDate,
        streams:
          streamsOptions.find((item) => item.label === accountData?.streams) ||
          prev.streams,
        company:
          clientOptions?.find((item) => item.label === accountData?.company) ||
          prev.company,
        relationshipOfficer:
          staffOptions.find(
            (item) => item.label === accountData?.operationOfficer
          ) || prev.relationshipOfficer,
        bank:
          bankOptions.find((item) => item.label === accountData?.bank) ||
          prev.bank,
      }));
    }
  }, [data]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  const { errorToast, successToast, infoToast } = useCustomToast();
  const navigate = useNavigate();
  const { mutate, isLoading } = useUpdateAccount({
    onSuccess: (res) => {
      successToast(res?.message);
      navigate(-1);
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const parseToNumber = (val) =>
    val ? Number(val.toString().replace(/,/g, "")) : 0;

  const handleSubmit = () => {
    const {
      streams,
      bank,
      transactionAmount,
      amountRemitted,
      operationOfficer,
      relationshipOfficer,
      revenueCommission,
      company,
      ...rest
    } = values;

    if (values.streams && values.bank) {
      mutate({
        id,
        body: {
          ...rest,
          transactionAmount: parseToNumber(values.transactionAmount),
          amountRemitted: parseToNumber(values.amountRemitted),
          revenueCommission: parseToNumber(values.revenueCommission),
          streams: values.streams?.label,
          bank: values.bank?.label,
          operationOfficerId: getStaff?.data?.id,
          relationshipOfficerId: values.relationshipOfficer?.value,
          companyId: values.company?.value,
        },
      });
    } else {
      infoToast("Either stream or bank was not selected");
    }
  };

  return (
    <Box>
      <Box my="28px">
        <GoBack />
      </Box>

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
          Account
        </Text>

        <Grid
          templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)" }}
          alignContent="center"
          gap="16px"
          mt="24px"
        >
          <CustomInput
            isLoading={isGetting}
            optional
            label="Date"
            name="creationDate"
            value={formatToShortDate(values?.creationDate)}
            onChange={handleChange}
          />

          <CustomInput
            isLoading={isGetting}
            optional
            label="Operation Officer"
            name="operationOfficer"
            value={getStaff?.data?.name}
            onChange={handleChange}
            isReadOnly
          />

          <Box pos="relative">
            <SelectInput
              opt
              arrow
              label="Streams"
              isLoading={isGetting}
              options={streamsOptions}
              value={values.streams}
              onChange={(selectedOption) =>
                setValues({ ...values, streams: selectedOption })
              }
            />
          </Box>

          <Box pos="relative">
            <SelectInput
              label="Company"
              opt
              arrow
              isLoading={isGetting || loading}
              options={clientOptions}
              value={values.company}
              onChange={(selectedOption) =>
                setValues({ ...values, company: selectedOption })
              }
            />
          </Box>

          <Box pos="relative">
            <SelectInput
              label="Relationship Officer"
              opt
              arrow
              isLoading={isGetting || isGetAllStaff}
              options={staffOptions}
              value={values.relationshipOfficer}
              onChange={(selectedOption) =>
                setValues({
                  ...values,
                  relationshipOfficer: selectedOption,
                })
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
          />

          <CustomInput
            optional
            name="revenueCommission"
            type="text"
            label="Revenue Commission"
            onChange={(e) => {
              let numStr = getNumber(e.target.value);
              const formattedValue = numStr
                ? formatNumberWithCommas(numStr)
                : "";
              setValues({
                ...values,
                revenueCommission: formattedValue,
              });
            }}
            value={values.revenueCommission}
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
          />

          <Box pos="relative">
            <SelectInput
              label="Bank"
              opt
              arrow
              isLoading={isGetting || isBank}
              options={bankOptions}
              value={values.bank}
              onChange={(selectedOption) =>
                setValues({ ...values, bank: selectedOption })
              }
            />
          </Box>

          <Flex align="center" mt="30px" gap="15px">
            <Button
              borderRadius="4px"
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
              onClick={handleSubmit}
              isLoading={isLoading}
              fontWeight={600}
              w="full"
              h="47px"
            >
              Update
            </Button>
          </Flex>
        </Grid>
      </Box>
    </Box>
  );
};

export default AccMgtDetails;

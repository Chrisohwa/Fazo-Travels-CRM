import React, { useEffect, useState } from "react";
import { Box, Button, Flex, Grid, Text } from "@chakra-ui/react";
import GoBack from "../../components/common/GoBackTab";
import { CustomInput, SelectInput } from "../../components/common/Inputs";
import {
  useGetAllProduct,
  useGetAllStrategy,
  useGetLead,
  useUpdateLead,
} from "../../services/query/client";
import { PRIVATE_PATHS } from "../../routes/constants";
import { useNavigate, useParams } from "react-router-dom";
import useCustomToast from "../../utils/notifications";
import ClientLayout from "../../components/data/ClientMgt/ClientLayout";
import { useGetAllStaffs } from "../../services/query/account";

const LeadDetails = () => {
  const { id } = useParams();
  const {
    data,
    isLoading: isGetting,
    refetch,
  } = useGetLead(id, {
    refetchOnWindowFocus: true,
  });
  useEffect(() => {
    refetch();
  }, []);

  const typeOptions = ["Company", "Individual", "Affiliate"]?.map(
    (item, i) => ({
      value: Number(i) + 1,
      label: item,
    })
  );

  const statusOptions = ["Pending", "Active", "Inactive", "Dormant"]?.map(
    (item, i) => ({
      value: Number(i) + 1,
      label: item,
    })
  );

  const { data: staffs, isLoading: isStaff } = useGetAllStaffs(100, 1, "", {
    refetchOnWindowFocus: true,
  });
  const officerOptions = staffs?.data?.map((item) => ({
    value: item.id,
    label: item.name,
  }));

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

  const [values, setValues] = useState({
    relationshipOfficer: null,
    clientName: "",
    clientEmail: "",
    clientNumber: "",
    probableProduct: null,
    source: "",
    strategyAdopted: null,
    type: null,
    capacity: "",
    status: null,
    discussed: "",
    svc: "",
  });

  useEffect(() => {
    if (data?.data) {
      const leadData = data?.data;
      setValues((prev) => ({
        ...leadData,
        relationshipOfficer:
          officerOptions?.find(
            (item) => item.label === leadData?.relationshipOfficer
          ) || prev.relationshipOfficer,
        probableProduct:
          productOptions?.find(
            (item) => item.label === leadData?.probableProduct
          ) || prev.probableProduct,
        strategyAdopted:
          strategyOptions?.find(
            (item) => item.label === leadData?.strategyAdopted
          ) || prev.strategyAdopted,
        type:
          typeOptions.find((item) => item.value === leadData?.type) ||
          prev.type,
        status:
          statusOptions.find((item) => item.label === leadData?.status) ||
          prev.status,
      }));
    }
  }, [data, staffs, strategy, product]);

  const handleChange = (name, value) => {
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  const { errorToast, successToast } = useCustomToast();
  const navigate = useNavigate();
  const { mutate, isLoading } = useUpdateLead({
    onSuccess: (res) => {
      successToast(res?.message);
      navigate(PRIVATE_PATHS.CLIENT_MGT_LEADS);
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = () => {
    const {
      type,
      status,
      relationshipOfficer,
      strategyAdopted,
      probableProduct,
      ...rest
    } = values;

    mutate({
      query: id,
      body: {
        ...rest,
        relationshipOfficerId: relationshipOfficer?.value,
        strategyAdoptedId: strategyAdopted?.value,
        probableProductId: probableProduct?.value,
        type: type?.value,
        status: status?.label,
      },
    });
  };

  const isLoadingData =
    isGetting || isStaff || strategyLoading || productLoading;

  return (
    <ClientLayout title="Leads">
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
          Lead
        </Text>

        <Grid
          templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)" }}
          alignContent="center"
          gap="16px"
          mt="24px"
        >
          <Box pos="relative">
            <SelectInput
              label="Relationship Officer"
              opt
              arrow
              isLoading={isLoadingData}
              options={officerOptions}
              value={values.relationshipOfficer}
              onChange={(selectedOption) =>
                handleChange("relationshipOfficer", selectedOption)
              }
            />
          </Box>
          <CustomInput
            isLoading={isLoadingData}
            optional
            label="Client Email"
            name="clientEmail"
            value={values?.clientEmail || ""}
            onChange={(e) => handleChange("clientEmail", e.target.value)}
          />
          <CustomInput
            isLoading={isLoadingData}
            optional
            label="Client Name"
            name="clientName"
            value={values?.clientName || ""}
            onChange={(e) => handleChange("clientName", e.target.value)}
          />
          <CustomInput
            isLoading={isLoadingData}
            optional
            label="Client Number"
            name="clientNumber"
            value={values?.clientNumber || ""}
            onChange={(e) => handleChange("clientNumber", e.target.value)}
          />
          <CustomInput
            isLoading={isLoadingData}
            optional
            label="Capacity of the Company/Individual/Affiliate?"
            name="capacity"
            value={values?.capacity || ""}
            onChange={(e) => handleChange("capacity", e.target.value)}
          />
          <Box pos="relative">
            <SelectInput
              label="Status"
              opt
              arrow
              isLoading={isLoadingData}
              options={statusOptions}
              value={values.status}
              onChange={(selectedOption) =>
                handleChange("status", selectedOption)
              }
            />
          </Box>

          <Box pos="relative">
            <SelectInput
              label="Probable Product"
              opt
              arrow
              isLoading={isLoadingData}
              options={productOptions}
              value={values.probableProduct}
              onChange={(selectedOption) =>
                handleChange("probableProduct", selectedOption)
              }
            />
          </Box>

          <CustomInput
            isLoading={isLoadingData}
            optional
            label="Discussed"
            name="discussed"
            value={values?.discussed || ""}
            onChange={(e) => handleChange("discussed", e.target.value)}
          />
          <CustomInput
            isLoading={isLoadingData}
            optional
            label="Source"
            name="source"
            value={values?.source || ""}
            onChange={(e) => handleChange("source", e.target.value)}
          />

          <Box pos="relative">
            <SelectInput
              label="Strategy Adopted"
              opt
              arrow
              isLoading={isLoadingData}
              options={strategyOptions}
              value={values.strategyAdopted}
              onChange={(selectedOption) =>
                handleChange("strategyAdopted", selectedOption)
              }
            />
          </Box>

          <Box pos="relative">
            <SelectInput
              label="Company/Individual"
              opt
              arrow
              isLoading={isLoadingData}
              options={typeOptions}
              value={values.type}
              onChange={(selectedOption) =>
                handleChange("type", selectedOption)
              }
            />
          </Box>

          <Box>
            {values?.type?.label !== "Individual" && values?.type?.label && (
              <CustomInput
                optional
                label="SVC"
                name="svc"
                type="number"
                value={values?.svc}
                onChange={(e) => handleChange("svc", e.target.value)}
              />
            )}
          </Box>
        </Grid>
        <Flex align="center" mt="30px" gap="15px" w="50%">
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
      </Box>
    </ClientLayout>
  );
};

export default LeadDetails;

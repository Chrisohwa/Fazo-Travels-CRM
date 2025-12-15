import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Flex,
  Grid,
  Image,
  Input,
  Skeleton,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { CustomInput, SelectInput } from "../../components/common/Inputs";
import { useGetDepts, useGetRoles } from "../../services/query/settings";
import useCustomToast from "../../utils/notifications";
import { useEditStaff, useGetStaff } from "../../services/query/account";
import { PRIVATE_PATHS } from "../../routes/constants";
import { convertToBase64, getAssetType } from "../../utils/helpers";
import { getEmailFromToken } from "../../utils/jwtEmail";

const StaffDetails = () => {
  const { id } = useParams();

  const {
    data,
    isLoading: isGetting,
    refetch,
  } = useGetStaff(id, {
    refetchOnWindowFocus: true,
  });

  const [file, setFile] = useState();
  const [values, setValues] = useState({
    name: "",
    email: "",
    designationId: "",
    role: { label: "SuperAdmin", value: "SuperAdmin" },
    phoneNumber: "",
  });
  const { errorToast, successToast } = useCustomToast();
  const [edit, setEdit] = useState(false);
  const [check, setCheck] = useState(false);
  const navigate = useNavigate();

  const { mutate, isLoading } = useEditStaff({
    onSuccess: (res) => {
      navigate(PRIVATE_PATHS.STAFF);
      refetch();
      successToast(res?.message);
      setCheck(false);
      setFile();
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const email = getEmailFromToken();
  const handleUploadChange = async (e, { name }) => {
    setCheck(true);
    const { designationId, role, ...rest } = values;
    const newFile = e.target.files[0];
    if (!newFile) return;

    try {
      const base64Content = await convertToBase64(newFile);
      const documentExtension = getAssetType(newFile);
      setFile((prevFiles) => ({
        ...prevFiles,
        [name]: {
          documentName: "profile_pic",
          documentExtension,
          base64Content,
        },
      }));
      mutate({
        query: id,
        body: {
          ...rest,
          role: role.value,
          designationId: designationId.value,
          profilePictureAttachment: {
            documentName: "profile_pic",
            documentExtension,
            base64Content,
            uploadedBy: email,
          },
        },
      });
    } catch (error) {
      console.error("Error converting file to base64:", error);
    }
  };

  const { data: depts, isLoading: isDept } = useGetDepts(100, 1, {
    refetchOnWindowFocus: true,
  });

  const deptOptions = depts?.data?.map((item, i) => ({
    value: item?.id,
    label: item?.departmentName,
  }));

  const { data: roles, isLoading: isRoles } = useGetRoles(100, 1, {
    refetchOnWindowFocus: true,
  });

  const roleOptions = roles?.data?.map((item, i) => ({
    value: item?.id,
    label: item?.name,
  }));

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (data) {
      const selectedDept = deptOptions?.find(
        (item) => item.label === data?.data?.departmentName
      );
      setValues({
        ...values,
        designationId: selectedDept,
        name: data?.data?.name,
        email: data?.data?.email,
        phoneNumber: data?.data?.phoneNumber,
      });
    }
  }, [data, depts]);

  const handleSubmit = () => {
    const { designationId, role, ...rest } = values;
    mutate({
      query: id,
      body: {
        ...rest,
        role: role.value,
        designationId: designationId.value,
      },
    });
  };

  return (
    <Box mt={{ base: "", md: "40px" }} w={{ base: "100%", md: "80%" }}>
      <Flex align="flex-end" justifyContent="space-between">
        <Flex align="flex-end" gap="15px">
          <Box as="form">
            <Input
              id="fileAttachment"
              onChange={(e) =>
                handleUploadChange(e, {
                  name: "fileAttachment",
                })
              }
              type="file"
              display="none"
              borderColor="black"
            />
            <label htmlFor="fileAttachment">
              <Flex
                border="1px solid #4FBAE1"
                rounded="full"
                cursor="pointer"
                w="84px"
                h="84px"
                justifyContent="center"
                align="center"
              >
                <Box pos="relative" className="parent_pfp">
                  <Box
                    pos="absolute"
                    zIndex={22}
                    className="pfp_bg"
                    color="#fff"
                    top="50%"
                    h="full"
                    pt="25px"
                    w="full"
                    rounded="full"
                    pl={isLoading && check ? "32%" : "30%"}
                    transform="translateY(-50%)"
                  >
                    {isLoading && check ? (
                      <Spinner
                        size="lg"
                        thickness="4px"
                        speed="1s"
                        color="#000"
                      />
                    ) : (
                      <Image
                        src="/assets/cam.png"
                        className="pfp"
                        w="32px"
                        h="32px"
                      />
                    )}
                  </Box>
                  <Avatar
                    src={data?.data?.profilePictureUrl}
                    w="84px"
                    h="84px"
                  />
                </Box>
              </Flex>
            </label>
          </Box>
          <Box color="#090C02">
            <Text fontWeight={500} fontSize="14px" lineHeight="100%">
              {data?.data?.name}
            </Text>
            <Text mt="5px" opacity={0.5} fontSize="12px" lineHeight="100%">
              {data?.data?.email}
            </Text>
          </Box>
        </Flex>

        <Button
          mt="16px"
          onClick={() => (!edit ? setEdit(true) : handleSubmit())}
          isLoading={isLoading && !check}
          fontWeight={600}
          w="117px"
          h="36px"
        >
          {edit ? "Save" : "Edit"}
        </Button>
      </Flex>

      <Grid
        mt="60px"
        gap="16px"
        templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)" }}
      >
        <CustomInput
          optional
          isLoading={isGetting}
          label="Full Name"
          isReadOnly={!edit}
          name="name"
          value={values?.name}
          onChange={handleChange}
          placeholder="Enter staff name"
        />
        <Skeleton isLoaded={!isGetting} h="44px" borderRadius="8px" mb="6px">
          <Box>
            <Text
              color="#42526D"
              fontSize="14px"
              fontWeight={500}
              lineHeight="20px"
              mb="6px"
              w="fit-content"
            >
              Department
            </Text>
            <SelectInput
              opt
              isDisabled={!edit}
              arrow
              isLoading={isDept}
              options={deptOptions}
              value={values.designationId}
              onChange={(selectedOption) =>
                setValues({ ...values, designationId: selectedOption })
              }
            />
          </Box>
        </Skeleton>
        <CustomInput
          optional
          label="Phone Number"
          isLoading={isGetting}
          isReadOnly={!edit}
          name="phoneNumber"
          type="tel"
          value={values?.phoneNumber}
          onChange={handleChange}
          placeholder="Enter staff phone number"
        />

        <Skeleton isLoaded={!isGetting} h="44px" borderRadius="8px" mb="6px">
          <Box>
            <Text
              color="#42526D"
              fontSize="14px"
              fontWeight={500}
              lineHeight="20px"
              mb="6px"
              w="fit-content"
            >
              Role
            </Text>
            <SelectInput
              opt
              arrow
              isLoading={isRoles}
              options={roleOptions}
              value={values.role}
              onChange={(selectedOption) =>
                setValues({ ...values, role: selectedOption })
              }
            />
          </Box>
        </Skeleton>
      </Grid>
    </Box>
  );
};

export default StaffDetails;

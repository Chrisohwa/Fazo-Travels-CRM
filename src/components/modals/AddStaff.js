import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Text,
} from "@chakra-ui/react";
import { CustomInput, SelectInput } from "../common/Inputs";
import { useGetDepts, useGetRoles } from "../../services/query/settings";
import { useAddStaff } from "../../services/query/account";
import useCustomToast from "../../utils/notifications";

const AddStaff = ({ isOpen, onClose, refetch }) => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    designationId: "",
    role: "",
    phoneNumber: "",
  });

  const close = () => {
    onClose();
    setValues({
      name: "",
      email: "",
      designationId: "",
      role:"",
      phoneNumber: "",
    });
  };

  const isDisabled = Object.values(values).some((value) => !value);
  const { data: depts, isLoading: isDept } = useGetDepts(100, 1, {
    refetchOnWindowFocus: true,
  });
  const { data: roles, isLoading: isRoles } = useGetRoles(100, 1, {
    refetchOnWindowFocus: true,
  });

  const deptOptions = depts?.data?.map((item, i) => ({
    value: item?.id,
    label: item?.departmentName,
  }));

  const roleOptions = roles?.data
    ?.filter((item) => item?.name !== "SuperAdmin")
    ?.map((item) => ({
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

  const { errorToast, successToast } = useCustomToast();

  const { mutate, isLoading } = useAddStaff({
    onSuccess: (res) => {
      refetch();
      successToast(res?.message);
      close();
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = () => {
    const { designationId, role, ...rest } = values;
    mutate({
      ...rest,
      role: role.value,
      designationId: designationId.value,
    });
  };

  return (
    <Drawer
      trapFocus={false}
      isOpen={isOpen}
      onClose={close}
      size="sm"
      placement="right"
    >
      <DrawerOverlay backdropFilter="auto" backdropBlur="2px" />
      <DrawerContent
        borderLeftRadius="20px"
        bg="#fff"
        color="#000"
        fontFamily="Open Sans"
      >
        <DrawerBody p="30px 20px" overflowY="auto">
          <Text color="#101828" fontWeight={600} fontSize="15px">
            Add new Team Member
          </Text>
          <Text mt="8px" color="#667085" fontSize="13px">
            An invite mail would be sent to your team member after you've
            submitted
          </Text>

          <Flex flexDir="column" gap="16px" mt="16px" mb="28px">
            <CustomInput
              optional
              label="Full Name"
              name="name"
              value={values?.name}
              onChange={handleChange}
              placeholder="Enter staff name"
            />
            <CustomInput
              optional
              label="Email"
              name="email"
              type="email"
              value={values?.email}
              onChange={handleChange}
              placeholder="Enter staff email"
            />
            <CustomInput
              optional
              label="Phone Number"
              name="phoneNumber"
              type="tel"
              value={values?.phoneNumber}
              onChange={handleChange}
              placeholder="Enter staff phone number"
            />
            <Box>
              <SelectInput
                opt
                arrow
                label="Department"
                isLoading={isDept}
                options={deptOptions}
                value={values.designationId}
                onChange={(selectedOption) =>
                  setValues({ ...values, designationId: selectedOption })
                }
              />
            </Box>
            <Box>
              <SelectInput
                opt
                arrow
                label="Role"
                isLoading={isRoles}
                options={roleOptions}
                value={values.role}
                onChange={(selectedOption) =>
                  setValues({ ...values, role: selectedOption })
                }
              />
            </Box>
            <Button
              mt="16px"
              isDisabled={isDisabled}
              onClick={handleSubmit}
              isLoading={isLoading}
              fontWeight={600}
              w="full"
              h="47px"
            >
              Submit
            </Button>
          </Flex>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default AddStaff;

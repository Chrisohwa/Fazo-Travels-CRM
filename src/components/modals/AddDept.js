import React, { useEffect, useState } from "react";
import ModalLayout from "./ModalLayout";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { CustomInput, SelectInput } from "../common/Inputs";
import { useGetAllStaffs } from "../../services/query/account";
import { useAddDept, useEditDept } from "../../services/query/settings";
import useCustomToast from "../../utils/notifications";

const AddDept = ({ isOpen, currentItem, onClose, refetch }) => {
  const [values, setValues] = useState({
    departmentName: "",
    staffId: "",
  });

  const close = () => {
    onClose();
    setValues({ departmentName: "", staffId: "" });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };
  const { data: staffs, isLoading: isStaff } = useGetAllStaffs(100, 1, "", {
    refetchOnWindowFocus: true,
  });

  const staffOptions = staffs?.data?.map((item, i) => ({
    value: item?.id,
    label: item?.name,
  }));

  const { errorToast, successToast } = useCustomToast();

  const { mutate, isLoading } = useAddDept({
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

  const { mutate: editMutate, isLoading: isEdit } = useEditDept({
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

  useEffect(() => {
    if (currentItem) {
      const selectedStaff = staffOptions?.find(
        (item) => item.value === currentItem?.staffId
      );
      setValues({
        departmentName: currentItem?.departmentName,
        staffId: selectedStaff,
      });
    }
  }, [currentItem, staffs]);

  const handleSubmit = () => {
    const { staffId, ...rest } = values;
    if (currentItem) {
      editMutate({
        query: currentItem.id,
        body: {
          ...rest,
          staffId: staffId.value,
        },
      });
    } else {
      mutate({
        ...rest,
        staffId: staffId.value,
      });
    }
  };

  return (
    <ModalLayout isOpen={isOpen} onClose={close}>
      <Text color="#101828" fontWeight={600} fontSize="15px">
        Add new Department
      </Text>

      <Flex flexDir="column" gap="16px" mt="16px" mb="28px">
        <CustomInput
          optional
          label="Department Name"
          name="departmentName"
          value={values?.departmentName}
          onChange={handleChange}
          placeholder="Enter department name"
        />
        <Box>
          <Text
            color="#42526D"
            fontSize="14px"
            fontWeight={500}
            lineHeight="20px"
            mb="6px"
            w="fit-content"
          >
            Line Manager
          </Text>
          <SelectInput
            opt
            arrow
            isLoading={isStaff}
            options={staffOptions}
            value={values.staffId}
            onChange={(selectedOption) =>
              setValues({ ...values, staffId: selectedOption })
            }
          />
        </Box>

        <Button
          mt="16px"
          isDisabled={!values.departmentName}
          onClick={handleSubmit}
          isLoading={isLoading || isEdit}
          fontWeight={600}
          w="full"
          h="47px"
        >
          Submit
        </Button>
      </Flex>
    </ModalLayout>
  );
};

export default AddDept;

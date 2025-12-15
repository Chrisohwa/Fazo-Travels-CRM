import React, { useState } from "react";
import { Box, Flex, Button, Text } from "@chakra-ui/react";
import { Formik, Form } from "formik";
import { SelectInput } from "../../../common/Inputs";
import ModalLayout from "../../ModalLayout";

const DigitalMarketerChangeStatus = ({ isOpen, onClose }) => {
  const statusValues = [
    { id: 1, name: "Completed" },
    { id: 2, name: "Pending" },
  ];
  const statusOptions = statusValues.map((item) => ({
    value: item.name,
    label: item.name,
  }));

  const initialValues = { statusValue: "" };

  const handleSubmit = (values, { resetForm }) => {
    
    resetForm();
    onClose();
  };

  return (
    <ModalLayout isOpen={isOpen} onClose={onClose}>
      <Box color="#444648" fontSize="10px" fontWeight={600} p="10px" mt="0px">
        <Formik initialValues={initialValues} onSubmit={handleSubmit}>
          {({
            values,
            setValues,
            handleSubmit,
            handleBlur,
            isValid,
            dirty,
          }) => (
            <Form onSubmit={handleSubmit}>
              <Text
                mb="14px"
                color="#090C02"
                fontWeight={700}
                fontSize="24px"
                lineHeight="100%"
                textTransform="capitalize"
              >
                Change Status
              </Text>
              <Flex flexDir="column" gap="13px">
                <SelectInput
                  arrow
                  placeHolder="Select status"
                  label="Status"
                  name="statusValue"
                  options={statusOptions}
                  value={values.statusValue}
                  onChange={(selectedOption) =>
                    setValues({ statusValue: selectedOption })
                  }
                  onBlur={handleBlur}
                />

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
                  >
                    Save
                  </Button>
                </Flex>
              </Flex>
            </Form>
          )}
        </Formik>
      </Box>
    </ModalLayout>
  );
};

export default DigitalMarketerChangeStatus;

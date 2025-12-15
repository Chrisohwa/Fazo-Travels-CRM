import React from "react";
import ModalLayout from "../ModalLayout";
import { Box, Flex, Text, Button } from "@chakra-ui/react";
import { TextInput, AuthInput } from "../../common/Inputs";
import { Formik, Form } from "formik";
import useCustomToast from "../../../utils/notifications";
import {
  strategyValidationSchema,
  strategyValues,
} from "../../../utils/validation";
import { useCreateStrategy } from "../../../services/query/client";

const CreateStrategy = ({ isOpen, onClose, refetch }) => {
  const { errorToast, successToast } = useCustomToast();
 const { mutate, isLoading } = useCreateStrategy({
    onSuccess: (res) => {
      refetch();
      successToast(res?.message);
      onClose();
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });
 
  const handleSubmit = (values, { resetForm }) => {
    mutate(values , {resetForm});
  };
  return (
    <ModalLayout isOpen={isOpen} onClose={onClose}>
      <Box color="#444648" fontSize="10px" fontWeight={600}>
        <Flex
          fontSize="18px"
          color="#090C02"
          my={{ base: "0px", md: "20px" }}
          borderBottom="1px solid #E4E6E8"
          justifyContent= "center"
        >
          <Text py="5px">Add Strategy</Text>
        </Flex>
        <Formik
          initialValues={strategyValues}
          onSubmit={handleSubmit}
          validationSchema={strategyValidationSchema}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleSubmit,
            handleBlur,
            isValid,
            dirty,
            resetForm,
          }) => (
            <Form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit(values, { resetForm });
              }}
            >
              <Flex flexDir="column" gap="16px">
                <AuthInput
                  optional
                  name="strategy"
                  label="Strategy Name"
                  onChange={handleChange}
                  value={values.strategy}
                  onBlur={handleBlur}
                  error={
                    errors?.strategy &&
                    touched?.strategy &&
                    errors?.strategy
                  }
                />

                <AuthInput
                  optional
                  name="target"
                  label="Target"
                  onChange={handleChange}
                  value={values.target}
                  onBlur={handleBlur}
                  error={errors?.target && touched?.target && errors?.target}
                />

                <TextInput
                  optional
                  name="description"
                  label="Description"
                  onChange={handleChange}
                  value={values.description}
                  onBlur={handleBlur}
                  error={
                    errors?.description &&
                    touched?.description &&
                    errors?.description
                  }
                  h="50px"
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
                    isLoading={isLoading}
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

export default CreateStrategy;

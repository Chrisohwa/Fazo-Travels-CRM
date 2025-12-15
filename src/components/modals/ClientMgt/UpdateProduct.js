import React from "react";
import ModalLayout from "../ModalLayout";
import { Flex, Skeleton, Button, Text } from "@chakra-ui/react";
import { Formik, Form } from "formik";
import { AuthInput, TextInput } from "../../common/Inputs";
import {
  productValidationSchema,
  strategyValidationSchema,
} from "../../../utils/validation";
import {
  useGetProduct,
  useGetStrategy,
  useUpdateProduct,
  useUpdateStrategy,
} from "../../../services/query/client";
import useCustomToast from "../../../utils/notifications";

const UpdateProduct = ({
  id,
  isOpen,
  onClose,
  refetch,
  title,
  headerColor = "#242628",
}) => {
  const { data, isLoading: isGettingProduct } = useGetProduct(id);

  const { successToast, errorToast } = useCustomToast();

  const { mutate: productMutate, isLoading: loadingProduct } = useUpdateProduct(
    {
      onSuccess: () => {
        successToast("Product updated successfully");
        refetch();
        onClose();
      },
      onError: (err) => {
        errorToast(err?.response?.data?.message || "Update failed");
      },
    }
  );

  const initialValues = {
    product: data?.data?.product || "",
    description: data?.data?.description || "",
  };

  const handleSubmit = (values) => {
    productMutate({ id, body: values });
  };

  return (
    <ModalLayout isOpen={isOpen} onClose={onClose}>
      {isGettingProduct ? (
        <Skeleton h="full" borderRadius="6px" />
      ) : (
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={productValidationSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            handleChange,
            handleBlur,
            errors,
            touched,
            isValid,
            dirty,
          }) => (
            <Form>
              <Flex justifyContent="center" align="center" flexDir="column">
                <Text
                  mb="20px"
                  color={headerColor}
                  fontWeight={700}
                  fontSize="24px"
                  lineHeight="100%"
                  textTransform="capitalize"
                >
                  {title}
                </Text>
              </Flex>

              <Flex flexDir="column" gap="20px">
                <AuthInput
                  optional
                  label="Product Name"
                  name="product"
                  value={values?.product}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.product && touched.product}
                />

                <TextInput
                  optional
                  label="Description"
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={
                    errors.description &&
                    touched.description &&
                    errors.description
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
                    isLoading={loadingProduct}
                    fontSize="14px"
                    isDisabled={!isValid || !dirty}
                  >
                    Update
                  </Button>
                </Flex>
              </Flex>
            </Form>
          )}
        </Formik>
      )}
    </ModalLayout>
  );
};

export default UpdateProduct;

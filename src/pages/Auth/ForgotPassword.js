import React from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { AuthInput } from "../../components/common/Inputs";
import { useSendOtp } from "../../services/query/auth";
import useCustomToast from "../../utils/notifications";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { errorToast, successToast } = useCustomToast();
  const { mutate, isLoading } = useSendOtp({
    onSuccess: (res) => {
      successToast(res?.message);
      navigate("/update-password");
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = (values) => {
    mutate({ authType: 3, ...values });
    sessionStorage.setItem("email", values?.email);
  };

  return (
    <Flex py="50px" flexDir="column" textAlign="center">
      <Text
        color="#101318"
        fontSize={{ base: "16px", md: "30px" }}
        lineHeight={{ base: "20px", md: "38px" }}
        fontWeight={600}
        textAlign="center"
        mb="12px"
      >
        Forgot Password
      </Text>
      <Text
        color="#091E42"
        fontSize={{ base: "14px", md: "16px" }}
        lineHeight={{ base: "20px", md: "24px" }}
        mb="32px"
      >
        A default password will be sent to you mail.
      </Text>

      <Formik
        onSubmit={handleSubmit}
        initialValues={{
          email: "",
        }}
        validationSchema={Yup.object().shape({
          email: Yup.string().email("Email is required"),
        })}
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
        }) => (
          <Form onSubmit={handleSubmit}>
            <Flex flexDir="column" gap="20px">
              <AuthInput
                optional
                req
                label="Email"
                name="email"
                value={values?.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors?.email && touched?.email && errors?.email}
                placeholder="Enter your email"
              />

              <Button
                mt="4px"
                isDisabled={!isValid || !dirty}
                type="submit"
                isLoading={isLoading}
                fontWeight={600}
                w="full"
                h="47px"
              >
                Send
              </Button>
            </Flex>
          </Form>
        )}
      </Formik>
    </Flex>
  );
};

export default ForgotPassword;

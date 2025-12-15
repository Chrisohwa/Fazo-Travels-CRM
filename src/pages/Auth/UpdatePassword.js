import React, { useState } from "react";
import { Button, Flex, Text } from "@chakra-ui/react";
import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";
import { AuthInput } from "../../components/common/Inputs";
import useCustomToast from "../../utils/notifications";
import { useResetPassword } from "../../services/query/auth";
import { passValues, validatePassSchema } from "../../utils/validation";

const UpdatePassword = () => {
  const navigate = useNavigate();
  const email = sessionStorage.getItem("email");
  const { errorToast, successToast } = useCustomToast();
  const [show, setShow] = useState({
    newPassword: false,
    defaultPassword: false,
    confirmPassword: false,
  });

  const { mutate, isLoading } = useResetPassword({
    onSuccess: (res) => {
      successToast(res?.message);
      navigate("/login");
      sessionStorage.removeItem("email");
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = (values) => {
    mutate({ ...values, email: email || values.email });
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
        Update Password
      </Text>
      <Text
        color="#091E42"
        fontSize={{ base: "14px", md: "16px" }}
        lineHeight={{ base: "20px", md: "24px" }}
        mb="32px"
      >
        Choose a strong password that includes a mix of letters, numbers, and
        symbols.
      </Text>

      <Formik
        onSubmit={handleSubmit}
        initialValues={passValues}
        validationSchema={validatePassSchema}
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
                isReadOnly={email}
                value={email || values?.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors?.email && touched?.email && errors?.email}
                placeholder="Enter your email"
              />
              <AuthInput
                optional
                req
                label="Default Password"
                name="defaultPassword"
                value={values?.defaultPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.defaultPassword &&
                  touched?.defaultPassword &&
                  errors?.defaultPassword
                }
                placeholder="Enter your default password"
                show
                onClick={() =>
                  setShow({ ...show, defaultPassword: !show.defaultPassword })
                }
                password={show ? false : true}
                type={show.defaultPassword ? "text" : "password"}
              />
              <AuthInput
                optional
                req
                label="Password"
                name="newPassword"
                value={values?.newPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.newPassword &&
                  touched?.newPassword &&
                  errors?.newPassword
                }
                placeholder="Enter new password"
                show
                onClick={() =>
                  setShow({ ...show, newPassword: !show.newPassword })
                }
                password={show ? false : true}
                type={show.newPassword ? "text" : "password"}
              />
              <AuthInput
                optional
                req
                label="Confirm Password"
                name="confirmPassword"
                value={values?.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.confirmPassword &&
                  touched?.confirmPassword &&
                  errors?.confirmPassword
                }
                placeholder="Confirm your password"
                show
                onClick={() =>
                  setShow({ ...show, confirmPassword: !show.confirmPassword })
                }
                password={show ? false : true}
                type={show.confirmPassword ? "text" : "password"}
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
                Save
              </Button>
            </Flex>
          </Form>
        )}
      </Formik>
    </Flex>
  );
};

export default UpdatePassword;

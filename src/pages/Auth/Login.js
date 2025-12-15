import React, { useState } from "react";
import { Button, Checkbox, Flex, Link, Text } from "@chakra-ui/react";
import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";
import { AuthInput } from "../../components/common/Inputs";
import { loginValues, validateLoginSchema } from "../../utils/validation";
import useCustomToast from "../../utils/notifications";
import { useLogin } from "../../services/query/auth";
import { PRIVATE_PATHS } from "../../routes/constants";

const Login = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [check, setCheck] = useState(false);

  const { errorToast, successToast } = useCustomToast();

  const { mutate, isLoading } = useLogin({
    onSuccess: (res) => {
      successToast(res?.message);
      sessionStorage.removeItem("email")
      localStorage.setItem(
        "access_token",
        JSON.stringify(res?.data?.accessToken)
      );
      navigate(PRIVATE_PATHS.DASHBOARD);
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = (values) => {
    mutate({ ...values, rememberMe: check });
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
        Log in to your account
      </Text>
      <Text
        color="#091E42"
        fontSize={{ base: "14px", md: "16px" }}
        lineHeight={{ base: "20px", md: "24px" }}
        mb="32px"
      >
        Welcome back! Please enter your details.
      </Text>

      <Formik
        onSubmit={handleSubmit}
        initialValues={loginValues}
        validationSchema={validateLoginSchema}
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
              <AuthInput
                optional
                req
                label="Password"
                name="password"
                value={values?.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  errors?.password && touched?.password && errors?.password
                }
                placeholder="Enter your password"
                show
                onClick={() => setShow((prev) => !prev)}
                password={show ? false : true}
                type={show ? "text" : "password"}
              />

              <Flex
                flexDir={{ base: "column", md: "row" }}
                gap={{ base: "10px", md: "unset" }}
                align={{ base: "flex-start", md: "center" }}
                justifyContent="space-between"
              >
                <Flex
                  w="fit-content"
                  onClick={() => setCheck((prev) => !prev)}
                  align="center"
                  cursor="pointer"
                  gap="8px"
                >
                  <Checkbox
                    isChecked={check}
                    onChange={() => setCheck((prev) => !prev)}
                    size="md"
                  />
                  <Text color="#373F4F" fontSize="14px" fontWeight={500}>
                    Remember for 30 days
                  </Text>
                </Flex>

                <Link
                  href="/forgot-password"
                  style={{
                    color: "#01ACF0",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  Forgot password?
                </Link>
              </Flex>

              <Button
                mt="4px"
                isDisabled={!isValid || !dirty}
                type="submit"
                isLoading={isLoading}
                fontWeight={600}
                w="full"
                h="47px"
              >
                Login
              </Button>
            </Flex>
          </Form>
        )}
      </Formik>

      <Text textAlign="center" color="#848484" mt="32px" fontSize="14px">
        Don't have an account?{" "}
        <span>
          <a href="/auth/register" style={{ color: "#01ACF0" }}>
            Sign up
          </a>
        </span>
      </Text>
    </Flex>
  );
};

export default Login;

import { Box, Flex, Heading, Text, useToast } from "@chakra-ui/react";

const BaseAlert = (props) => {
  const { backgroundColor, ...style } = props;

  return (
    <Flex
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      {...style}
      mt={8}
      ml={{ base: "unset", md: "150px" }}
      px={4}
      w="full" fontFamily="Open Sans"
      borderRadius="10px"
      border="1px solid #F4F6F8"
      boxShadow="0px 4px 14px 0px rgba(110, 110, 110, 0.15)"
      bgColor={`#fff`}
    >
      <Box pt="10px" textAlign="center" w="full">
        <Heading
         
          fontSize="16px"
          lineHeight="100%"
          color={`${style.color}.700`}
          fontWeight="500"
        >
          {props.title}
        </Heading>
        {props.details ? (
          <Text py="12px" color="#646668" lineHeight="100%" fontSize="12px">
            {props.details}
          </Text>
        ) : null}
        <Flex justifyContent="center" align="center">
          <Flex
            justifyContent="center"
            bgColor={backgroundColor}
            align="center"
            className="toast"
          ></Flex>
        </Flex>
      </Box>
    </Flex>
  );
};

export const SuccessAlert = (props) => {
  return <BaseAlert backgroundColor="green" color="green" {...props} />;
};

export const ErrorAlert = (props) => {
  return <BaseAlert backgroundColor="orange" color="orange" {...props} />;
};
export const WarningAlert = (props) => {
  return <BaseAlert backgroundColor="orange" color="orange" {...props} />;
};
export const InfoAlert = (props) => {
  return <BaseAlert backgroundColor="blue" color="blue" {...props} />;
};

const useCustomToast = () => {
  const toast = useToast();

  const successToast = (successMsg = "Operation successful", pos = "top") => {
    const id = "success";
    if (!toast.isActive(id)) {
      return toast({
        id: id,
        // @ts-ignore
        position: pos,
        isClosable: true,
        duration: 3000,
        render: () => <SuccessAlert title="Success" details={successMsg} />,
      });
    }
  };

  const errorToast = (errorMessage = "Error occurred", pos = "top") => {
    const id = "error";
    if (!toast.isActive(id)) {
      return toast({
        id: id,
        // @ts-ignore
        position: pos,
        isClosable: true,
        duration: 3000,
        render: () => <ErrorAlert title="Error" details={errorMessage} />,
      });
    }
  };

  const warningToast = (warningMessage = "Warning", pos = "top") => {
    const id = "warning";
    if (!toast.isActive(id)) {
      return toast({
        id: id,
        // @ts-ignore
        position: pos,
        isClosable: true,
        duration: 3000,
        render: () => <WarningAlert title="Warning" details={warningMessage} />,
      });
    }
  };

  const infoToast = (infoMessage = "Info", pos = "top") => {
    const id = "info";
    if (!toast.isActive(id)) {
      return toast({
        id: id,
        // @ts-ignore
        position: pos,
        isClosable: true,
        duration: 3000,
        render: () => <InfoAlert title="Info" details={infoMessage} />,
      });
    }
  };

  return {
    successToast,
    errorToast,
    warningToast,
    infoToast,
  };
};

export default useCustomToast;

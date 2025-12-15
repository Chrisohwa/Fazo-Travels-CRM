import React from "react";
import { Box, Flex, Button, Text } from "@chakra-ui/react";
import { Formik, Form } from "formik";
import { SelectInput } from "../common/Inputs";
import ModalLayout from "../modals/ModalLayout";
import useCustomToast from "../../utils/notifications";
import { getUserIdFromToken } from "../../utils/jwtEmail";

const ChangeStatusOrAssign = ({
  isOpen,
  onClose,
  title,
  passOnData,
  statusValues,
  isLoading,
  operationId,
  serviceTypeName,
  statusMutationHook,
  assignOfficerMutationHook,
  refetch = () => {},
}) => {
  const userId = getUserIdFromToken();
  const { errorToast, successToast } = useCustomToast();
  const isPassOn = title?.toLowerCase() === "pass on";
  const isChangeStatus = title?.toLowerCase() === "change status";

  const options = isPassOn
    ? passOnData.map((item) => ({ value: item.id, label: item.name }))
    : statusValues.map((item) => ({ value: item.id, label: item.name }));

  const initialValues = {
    selection: "",
  };

  const { mutate: updateStatusMutate, isLoading:loadingStatus } = statusMutationHook({
    onSuccess: (res) => {
      successToast(res?.message);
      refetch?.();
      onClose();
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An error occurred"
      );
    },
  });

  const { mutate: officerMutate, isLoading: loadingOfficer } = assignOfficerMutationHook({
    onSuccess: (res) => {
      successToast(res?.message);
      refetch?.();
      onClose();
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An error occurred"
      );
    },
  });

  const servicesValue = (service) => {
    const services = {
      1: "flight",
      2: "package",
      3: "protocol",
      4: "visa",
      5: "accommodation",
    };
    return services[service] || "no service";
  };
  const statusMapper = (value) => {
    const mappedStatus = {
      1: "Pending",
      2: "Completed",
      3: "Incomplete",
    };
    return mappedStatus[value] || "no service";
  };

  const handleSubmit = (values) => {
    const formattedValues = values?.selection?.value;

    if (isChangeStatus) {
      if (["digital_marketer", "finance", "sales"].includes(serviceTypeName)) {
        updateStatusMutate({
          id: operationId,
          status: formattedValues,
        });
      } else if (
        ["flight", "package", "protocol", "visa", "accommodation"].includes(
          servicesValue(serviceTypeName)
        )
      ) {
        updateStatusMutate({
          operationId,
          serviceTypeName: servicesValue(serviceTypeName),
          status: statusMapper(formattedValues),
          operationOfficerId: userId,
        });
      }
    } else if (isPassOn) {
      if (["digital_marketer", "finance", "sales"].includes(serviceTypeName)) {
        officerMutate({
          id: operationId,
          staffId:formattedValues,
        });
      } else {
        officerMutate({
          id: operationId,
          serviceTypeName: servicesValue(serviceTypeName),
          operationOfficerId: formattedValues,
        });
      }
    }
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
                {title}
              </Text>

              <Flex flexDir="column" gap="50px" minH="200px">
                {(isPassOn || isChangeStatus) && (
                  <SelectInput
                    arrow
                    placeHolder={isPassOn ? "Select staff..." : "Select status"}
                    label={isPassOn ? "All Staff" : "Status"}
                    name="selection"
                    options={options}
                    value={values.selection}
                    onChange={(selectedOption) =>
                      setValues({ selection: selectedOption })
                    }
                    onBlur={handleBlur}
                  />
                )}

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
                    isLoading={loadingOfficer || loadingStatus}
                    onClick={handleSubmit}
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

ChangeStatusOrAssign.defaultProps = {
  refetch: () => {},
};

export default ChangeStatusOrAssign;

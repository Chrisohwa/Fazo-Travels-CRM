import React from "react";
import {
  Box,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Text,
  Button,
} from "@chakra-ui/react";
import { AuthInput, SelectInput } from "../../../common/Inputs";
import { useBreakpointValue } from "@chakra-ui/react";
import { Formik, Form } from "formik";
import {
  financialInputActivityValidationSchema,
  financialInputActivityValues,
} from "../../../../utils/validation";
import { getNumber, formatNumberWithCommas } from "../../../../utils/helpers";
import useCustomToast from "../../../../utils/notifications";
import { useCreateFinance } from "../../../../services/query/workLog";
import { getUserIdFromToken } from "../../../../utils/jwtEmail";
import { useGetStaff } from "../../../../services/query/account";

const AddFinanceInputActivity = ({ isOpen, onClose, refetch }) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { errorToast, successToast } = useCustomToast();
  const userId = getUserIdFromToken();
  const { data: getStaff, isLoading: isGetting } = useGetStaff(userId, {
    refetchOnWindowFocus: true,
  });

  const { mutate, isLoading } = useCreateFinance({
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
  const reviewedOptions = ["Yes", "No"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));
  const monthlyPlOptions = ["Yes", "No"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));
  const chargesReportOptions = ["Yes", "No"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));

  const handleSubmit = (values, { resetForm }) => {
    const { status, staffName, staffId, reviewedByWhom,reviewed,reportsOnChargesCreated,monthlyPLCreated, tasksAchievedForTheDay, ...rest } = values;
    const formattedValue = {
      ...rest,
      reviewed: values?.reviewed?.label,
      tasksAchievedForTheDay: Number(values?.tasksAchievedForTheDay),
      monthlyPLCreated: values?.monthlyPLCreated?.label,
      reportsOnChargesCreated: values?.reportsOnChargesCreated?.label,
      staffId: getStaff?.data?.id,
      reviewedByWhom: ["yes", "no"].includes(
        values.reviewed?.label?.toLowerCase()
      )
        ? values.reviewedByWhom
        : null,
    };
   
    mutate(formattedValue, { resetForm });
  };

  return (
    <Drawer
      autoFocus={false}
      isOpen={isOpen}
      placement={isMobile ? "bottom" : "right"}
      onClose={onClose}
      size="md"
    >
      <DrawerOverlay />
      <DrawerContent
        borderTopLeftRadius={isMobile ? "" : "16px"}
        borderBottomLeftRadius={isMobile ? "" : "16px"}
      >
        <DrawerBody
          overflowY="scroll"
          borderRadius="16px"
          sx={{
            fontSize: "10px",
            fontFamily: "Open Sans",
          }}
        >
          <Box color="#444648" fontSize="10px" fontWeight={600}>
            <Formik
              initialValues={financialInputActivityValues}
              validationSchema={financialInputActivityValidationSchema}
              onSubmit={handleSubmit}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleSubmit,
                handleBlur,
                setValues,
                isValid,
                dirty,
              }) => (
                <Flex flexDir="column" font>
                  <Box
                    fontSize="18px"
                    color="#090C02"
                    my={{ base: "0px", md: "20px" }}
                    borderBottom="1px solid #E4E6E8"
                  >
                    <Text py="5px">Input Service</Text>
                  </Box>
                  <Form onSubmit={handleSubmit}>
                    <Flex
                      flexDir="column"
                      pl={{ base: "0px", md: "10px" }}
                      gap="13px"
                      fontSize="10px"
                    >
                      <AuthInput
                        optional
                        name="staffName"
                        label="Staff Name "
                        onChange={handleChange}
                        value={getStaff?.data?.name}
                        onBlur={handleBlur}
                        error={
                          errors?.staffName &&
                          touched?.staffName &&
                          errors?.staffName
                        }
                        isReadOnly
                      />

                      <AuthInput
                        optional
                        name="tasksAchievedForTheDay"
                        type="text"
                        label="Tasks Achieved For The Day"
                        onChange={(e) => {
                          let numStr = getNumber(e.target.value);

                          const formattedValue = numStr
                            ? formatNumberWithCommas(numStr)
                            : "";

                          setValues({
                            ...values,
                            tasksAchievedForTheDay: formattedValue,
                          });
                        }}
                        value={values.tasksAchievedForTheDay}
                        onBlur={handleBlur}
                        error={
                          errors?.tasksAchievedForTheDay &&
                          touched?.tasksAchievedForTheDay &&
                          errors?.tasksAchievedForTheDay
                        }
                      />

                      <AuthInput
                        optional
                        name="challengesEncountered"
                        label="Challenges Encountered"
                        onChange={handleChange}
                        value={values.challengesEncountered}
                        onBlur={handleBlur}
                        error={
                          errors?.challengesEncountered &&
                          touched?.challengesEncountered &&
                          errors?.challengesEncountered
                        }
                      />

                      <AuthInput
                        optional
                        name="reasonsForChallenges"
                        label="Reason For Challenge"
                        onChange={handleChange}
                        value={values.reasonsForChallenges}
                        onBlur={handleBlur}
                        error={
                          errors?.reasonsForChallenges &&
                          touched?.reasonsForChallenges &&
                          errors?.reasonsForChallenges
                        }
                      />

                      <AuthInput
                        optional
                        name="tasksYetToBeAchieved"
                        label="Tasks Yet to be achieved?"
                        onChange={handleChange}
                        value={values.tasksYetToBeAchieved}
                        onBlur={handleBlur}
                        error={
                          errors?.tasksYetToBeAchieved &&
                          touched?.tasksYetToBeAchieved &&
                          errors?.tasksYetToBeAchieved
                        }
                      />

                      {/* <AuthInput
                        optional
                        name="reportsOnChargesCreated"
                        label="Reports on Charges Created?"
                        onChange={handleChange}
                        value={values.reportsOnChargesCreated}
                        onBlur={handleBlur}
                        error={
                          errors?.reportsOnChargesCreated &&
                          touched?.reportsOnChargesCreated &&
                          errors?.reportsOnChargesCreated
                        }
                      /> */}

                      <Box pos="relative">
                        <SelectInput
                          opt
                          arrow
                          label="Reports on Charges Created?"
                          options={chargesReportOptions}
                          value={values.reportsOnChargesCreated}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              reportsOnChargesCreated: selectedOption,
                            })
                          }
                        />
                      </Box>

                      {/* <AuthInput
                        optional
                        name="monthlyPLCreated"
                        label="Monthly P/L Created?"
                        onChange={handleChange}
                        value={values.monthlyPLCreated}
                        onBlur={handleBlur}
                        error={
                          errors?.monthlyPLCreated &&
                          touched?.monthlyPLCreated &&
                          errors?.monthlyPLCreated
                        }
                      /> */}

                      <Box pos="relative">
                        <SelectInput
                          opt
                          arrow
                          label="Monthly P/L Created?"
                          options={monthlyPlOptions}
                          value={values.monthlyPLCreated}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              monthlyPLCreated: selectedOption,
                            })
                          }
                        />
                      </Box>

                      {/* <AuthInput
                        optional
                        name="reviewed"
                        label="Reviewed?"
                        onChange={handleChange}
                        value={values.reviewed}
                        onBlur={handleBlur}
                        error={
                          errors?.reviewed &&
                          touched?.reviewed &&
                          errors?.reviewed
                        }
                      /> */}

                      <Box pos="relative">
                        <SelectInput
                          opt
                          arrow
                          label="Reviewed?"
                          options={reviewedOptions}
                          value={values.reviewed}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              reviewed: selectedOption,
                            })
                          }
                        />
                      </Box>

                      <AuthInput
                        optional
                        name="reviewedByWhom"
                        label="Reviewed By Whom?"
                        onChange={handleChange}
                        value={values.reviewedByWhom}
                        onBlur={handleBlur}
                        error={
                          errors?.reviewedByWhom &&
                          touched?.reviewedByWhom &&
                          errors?.reviewedByWhom
                        }
                        isDisabled={
                          values.reviewed?.label?.toLowerCase() === "yes"
                            ? false
                            : true
                        }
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
                          isLoading={isLoading}
                        >
                          Save
                        </Button>
                      </Flex>
                    </Flex>
                  </Form>
                </Flex>
              )}
            </Formik>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default AddFinanceInputActivity;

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
  digitalMarketerInputActivityValues,
  digitalMarketerValidationSchema,
} from "../../../../utils/validation";
import { getNumber, formatNumberWithCommas } from "../../../../utils/helpers";
import useCustomToast from "../../../../utils/notifications";
import { useCreateDigitalMarketer } from "../../../../services/query/workLog";
import { useGetStaff } from "../../../../services/query/account";
import { getUserIdFromToken } from "../../../../utils/jwtEmail";
import { SocialMediaPlatforms } from "../../../common/constants";

const AddDigitalMarketInputActivity = ({
  isOpen,
  onClose,
  refetch,
  onSuccess,
}) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { errorToast, successToast } = useCustomToast();
  const userId = getUserIdFromToken();
  const { data: getStaff, isLoading: isGetting } = useGetStaff(userId, {
    refetchOnWindowFocus: true,
  });

  const reviewedOptions = ["Yes", "No"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));
  const calendarOptions = ["Yes", "No"]
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));

  const socialMediaOptions = SocialMediaPlatforms
    .sort((a, b) => a.localeCompare(b))
    ?.map((item, i) => ({
      value: Number(i) + 1,
      label: item,
    }));

  const { mutate, isLoading } = useCreateDigitalMarketer({
    onSuccess: (res) => {
      refetch();
      successToast(res?.message);
      onClose();
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = (values, { resetForm }) => {
    const { reviewedByWhom, staffName,staffId, status,calendarForWeekCreated,reviewed,onWhatPlatform, ...rest } = values;
    const formattedValue = {
      ...rest,
      onWhatPlatform: values?.onWhatPlatform?.label,
      staffId: getStaff?.data?.id,
      calendarForWeekCreated: values?.calendarForWeekCreated?.label,
      reviewed: values?.reviewed?.label,
      reviewedByWhom: ["yes", "no"].includes(values.reviewed?.label?.toLowerCase())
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
              initialValues={digitalMarketerInputActivityValues}
              validationSchema={digitalMarketerValidationSchema}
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
                        name="numberOfPostsPerDay"
                        type="text"
                        label="Number of Post"
                        onChange={(e) => {
                          let numStr = getNumber(e.target.value);

                          const formattedValue = numStr
                            ? formatNumberWithCommas(numStr)
                            : "";

                          setValues({
                            ...values,
                            numberOfPostsPerDay: formattedValue,
                          });
                        }}
                        value={values.numberOfPostsPerDay}
                        onBlur={handleBlur}
                        error={
                          errors?.numberOfPostsPerDay &&
                          touched?.numberOfPostsPerDay &&
                          errors?.numberOfPostsPerDay
                        }
                      />

                      <AuthInput
                        optional
                        name="postWasAbout"
                        label="Post was about?"
                        onChange={handleChange}
                        value={values.postWasAbout}
                        onBlur={handleBlur}
                        error={
                          errors?.postWasAbout &&
                          touched?.postWasAbout &&
                          errors?.postWasAbout
                        }
                      />

                      {/* <AuthInput
                        optional
                        name="onWhatPlatform"
                        label="On what Platform"
                        onChange={handleChange}
                        value={values.onWhatPlatform}
                        onBlur={handleBlur}
                        error={
                          errors?.onWhatPlatform &&
                          touched?.onWhatPlatform &&
                          errors?.onWhatPlatform
                        }
                      /> */}

                      <Box pos="relative">
                        <SelectInput
                          opt
                          arrow
                          label="On what Platform"
                          options={socialMediaOptions}
                          value={values.onWhatPlatform}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              onWhatPlatform: selectedOption,
                            })
                          }
                        />
                      </Box>

                      {/* <AuthInput
                        optional
                        name="calendarForWeekCreated"
                        label="Calendar for the week Created?"
                        onChange={handleChange}
                        value={values.calendarForWeekCreated}
                        onBlur={handleBlur}
                        error={
                          errors?.calendarForWeekCreated &&
                          touched?.calendarForWeekCreated &&
                          errors?.calendarForWeekCreated
                        }
                      /> */}

                      <Box pos="relative">
                        <SelectInput
                          opt
                          arrow
                          label="Calendar for the week Created?"
                          options={calendarOptions}
                          value={values.calendarForWeekCreated}
                          onChange={(selectedOption) =>
                            setValues({
                              ...values,
                              calendarForWeekCreated: selectedOption,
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
                        name="reasonForChallenges"
                        label="Reason For Challenge"
                        onChange={handleChange}
                        value={values.reasonForChallenges}
                        onBlur={handleBlur}
                        error={
                          errors?.reasonForChallenges &&
                          touched?.reasonForChallenges &&
                          errors?.reasonForChallenges
                        }
                      />
                      <AuthInput
                        optional
                        name="initiatives"
                        label="Initiatives? Please share"
                        onChange={handleChange}
                        value={values.initiatives}
                        onBlur={handleBlur}
                        error={
                          errors?.initiatives &&
                          touched?.initiatives &&
                          errors?.initiatives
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

export default AddDigitalMarketInputActivity;

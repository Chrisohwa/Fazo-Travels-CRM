import React, { useState } from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { BsFilter, BsSearch } from "react-icons/bs";
import { MdClose } from "react-icons/md";
import { CustomInput, SelectInput } from "./Inputs";
import DatePicker from "react-multi-date-picker";
import { Statuses } from "./constants";
import { formatDate } from "../../utils/helpers";

const Filter = ({
  filtArray,
  fieldToCompare,
  search,
  onChange,
  title,
  setFiltArray,
  noSearch,
  alt,
}) => {
  const [show, setShow] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [values, setValues] = useState({
    title: "",
    type: "",
    dropFilter: "",
    creationDate: "",
    filter: "",
  });

  const getLabelForValue = (value) => {
    const option = fieldToCompare?.find((option) => option?.value === value);
    return option ? option.label : value;
  };

  const handleClick = () => {
    const existingCreationDateIndex = filtArray.findIndex(
      (filter) => filter.dropFilter === values?.dropFilter
    );

    if (values.creationDate !== "") {
      if (existingCreationDateIndex !== -1) {
        setFiltArray((prevFiltArray) => [
          ...prevFiltArray.slice(0, existingCreationDateIndex),
          {
            dropFilter: values?.dropFilter,
            title: values?.title,
            creationDate: values.creationDate,
          },
          ...prevFiltArray.slice(existingCreationDateIndex + 1),
        ]);
      } else {
        setFiltArray((prevFiltArray) => [
          ...prevFiltArray,
          {
            dropFilter: values?.dropFilter,
            title: values?.title,
            creationDate: values.creationDate,
          },
        ]);
      }
    }

    resetValues();
  };

  const removeFilter = (indexToRemove) => {
    setFiltArray((prevFiltArray) =>
      prevFiltArray?.filter((_, index) => index !== indexToRemove)
    );
  };

  const statusOptions = Statuses?.map((status) => ({
    value: status?.id,
    label: status?.name,
  }));

  const handleSelectChange = (selectedOption, { name }) => {
    setValues({
      ...values,
      [name]: selectedOption.value,
    });
  };

  const resetValues = () => {
    setValues({ ...values, type: "", filter: "", creationDate: "" });
    setSelectedFilter(null);
  };

  const resetAllValues = () => {
    setValues({
      title: "",
      type: "",
      dropFilter: "",
      gte: "",
      gteType: "",
      lteType: "",
      lte: "",
      filter: "",
    });
  };

  const normalizedFieldOptions = fieldToCompare?.map((field) =>
    typeof field === "string"
      ? { value: field, label: field.charAt(0).toUpperCase() + field.slice(1) }
      : field
  );
  // Replace all fieldOptions usage with normalizedFieldOptions
  const fieldOptions = normalizedFieldOptions;

  return (
    <Box pos="relative" zIndex={4}>
      <Flex align="center" justifyContent="space-between">
        <Text color="#242628" fontSize="14px" fontWeight={600}>
          {title}
        </Text>

        <Flex align="center" gap="12px">
          <Box w="240px" display={noSearch ? "none" : "block"}>
            <CustomInput
              search
              optional
              value={search}
              onChange={onChange}
              placeholder="Search"
            />
          </Box>
          <Box>{alt}</Box>
          <Button
            border="1px solid #d4d6d8"
            h="45px"
            display="flex"
            px="16px"
            _hover={{ bg: "transparent" }}
            _active={{ bg: "transparent" }}
            _focus={{ bg: "transparent" }}
            bg="transparent"
            borderRadius="8px"
            onClick={() =>
              show
                ? (setShow(false), resetAllValues(), setFiltArray([]))
                : setShow(true)
            }
            gap="16px"
            fontSize="14px"
          >
            <Box color="#646668">Filter</Box>
            {show ? (
              <MdClose fill="#646668" size="20px" />
            ) : (
              <BsFilter fill="#646668" size="20px" />
            )}
          </Button>
        </Flex>
      </Flex>
      {show && (
        <Flex
          mt="16px"
          flexDir={{ base: "column", md: "row" }}
          align={{ base: "flex-start", md: "center" }}
          gap="24px"
        >
          <Box w={{ base: "100%", md: "30%" }}>
            <Box
              fontSize="14px"
              fontWeight={500}
              lineHeight="100%"
              mb="8px"
              color="#646668"
            >
              Field/Column
            </Box>

            <SelectInput
              options={fieldOptions}
              value={selectedTitle}
              onChange={(selectedOption) => {
                setSelectedTitle(selectedOption);
                handleSelectChange(selectedOption, { name: "title" });
                setValues({
                  ...values,
                  title: selectedOption.value,
                  dropFilter: selectedOption.label,
                });
              }}
            />
          </Box>
          {(selectedTitle !== "" || filtArray.length) && (
            <>
              {values?.title === "creationDate" ? (
                <>
                  <Box w={{ base: "100%", md: "30%" }}>
                    <Box
                      fontSize="14px"
                      fontWeight={500}
                      lineHeight="100%"
                      mb="8px"
                      color="#646668"
                    >
                      Date: yyyy/mm/dd
                    </Box>
                    <Flex
                      align="center"
                      w="full"
                      border="1px solid #d4d6d8"
                      borderLeft="0"
                      borderRadius="4px"
                      h="44px"
                    >
                      <Box className="new_class" w="full">
                        <DatePicker
                          placeholder="Select Date"
                          value={values?.creationDate}
                          onChange={(date) => {
                            setValues({ ...values, creationDate: date });
                          }}
                        />
                      </Box>
                      <Flex
                        justifyContent="center"
                        align="center"
                        h="44px"
                        cursor="pointer"
                        onClick={() => handleClick()}
                        w="10%"
                      >
                        <BsSearch fill="#646668" size="15px" />
                      </Flex>
                    </Flex>
                  </Box>{" "}
                </>
              ) : (
                ""
              )}

              {values?.title === "creationDate" ||
              values?.title?.includes("Date") ? (
                ""
              ) : (
                <>
                  <Box w="full">
                    <Box
                      fontSize="14px"
                      fontWeight={500}
                      lineHeight="100%"
                      mb="8px"
                      color="#646668"
                    >
                      Search In
                    </Box>

                    {values?.dropFilter?.includes("Status") ? (
                      <Flex
                        width="50%"
                        color="#646668"
                        cursor={
                          values?.filter === "" || values?.dropFilter === ""
                            ? ""
                            : "pointer"
                        }
                        align="center"
                        borderRadius="4px"
                        border={values?.filter ? "none" : "1px solid #D4D6D8"}
                        background={values?.filter ? "#F4F6F8" : "unset"}
                      >
                        <Box w="full">
                          <SelectInput
                            borderRight
                            options={statusOptions}
                            value={selectedFilter}
                            onChange={(selectedOption) => {
                              setSelectedFilter(selectedOption);
                              handleSelectChange(selectedOption, {
                                name: "filter",
                              });
                            }}
                          />
                        </Box>
                        <Flex
                          justifyContent="center"
                          align="center"
                          h="44px"
                          w="10%"
                          onClick={() => {
                            if (
                              values.filter !== "" &&
                              values.dropFilter !== ""
                            ) {
                              const existingIndex = filtArray.findIndex(
                                (filter) =>
                                  filter.title === values.title &&
                                  filter.dropFilter === values.dropFilter
                              );

                              if (existingIndex !== -1) {
                                setFiltArray((prevFiltArray) => [
                                  ...prevFiltArray.slice(0, existingIndex),
                                  values,
                                  ...prevFiltArray.slice(existingIndex + 1),
                                ]);
                              } else {
                                setFiltArray((prevFiltArray) => [
                                  ...prevFiltArray,
                                  values,
                                ]);
                              }

                              resetValues();
                            }
                          }}
                        >
                          <BsSearch fill="#646668" size="15px" />
                        </Flex>
                      </Flex>
                    ) : (
                      <Box w={{ base: "", md: "50%" }}>
                        <CustomInput
                          aut
                          mb
                          placeholder="Add search item"
                          value={values?.filter}
                          onChange={(e) =>
                            setValues({ ...values, filter: e.target.value })
                          }
                          add
                          onAdd={() => {
                            const existingIndex = filtArray.findIndex(
                              (filter) =>
                                filter.title === values.title &&
                                filter.dropFilter === values.dropFilter
                            );

                            if (existingIndex !== -1) {
                              setFiltArray((prevFiltArray) => [
                                ...prevFiltArray.slice(0, existingIndex),
                                values,
                                ...prevFiltArray.slice(existingIndex + 1),
                              ]);
                            } else {
                              setFiltArray((prevFiltArray) => [
                                ...prevFiltArray,
                                values,
                              ]);
                            }

                            resetValues();
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                </>
              )}
            </>
          )}
        </Flex>
      )}

      {filtArray?.length ? (
        <Box w="fit-content" mt="15px">
          <Box
            fontSize="14px"
            mb="8px"
            fontWeight={500}
            lineHeight="100%"
            color="#646668"
          >
            Filters
          </Box>
          <Flex
            borderRadius="4px"
            bg="#f4f6f8"
            border="1px solid #d4d6d8"
            py="8px"
            justifyContent="space-between"
            flexWrap="wrap"
            w="full"
            gap="8px"
            align="center"
            px="16px"
          >
            {filtArray?.map((dat, i) => (
              <Flex
                key={i}
                borderRadius="2px"
                align="center"
                gap="8px"
                bg="#d4d6d8"
                p="6px"
              >
                <Box
                  fontSize="14px"
                  fontWeight={500}
                  lineHeight="100%"
                  color="#646668"
                >
                  {getLabelForValue(dat?.title)}{" "}
                  <span
                    style={{
                      color: "#01ACF0",
                      textDecoration: "underline",
                    }}
                  >
                    Equals
                  </span>
                  :
                </Box>

                <Box fontSize="14px" lineHeight="100%" color="#646668">
                  "
                  {dat?.creationDate
                    ? formatDate(dat?.creationDate)
                    : dat?.title === "status"
                      ? Statuses?.find((item) => item?.id === dat?.filter)?.name
                      : dat?.filter && !dat?.gte && !dat?.lte
                        ? dat?.filter
                        : dat?.filter && dat?.filter}
                  "
                </Box>

                <MdClose
                  cursor="pointer"
                  onClick={() => removeFilter(i)}
                  fill="#242628"
                  size="12px"
                />
              </Flex>
            ))}
          </Flex>
        </Box>
      ) : (
        ""
      )}
    </Box>
  );
};

export default Filter;

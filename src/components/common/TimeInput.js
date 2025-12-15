import React, { useId } from "react";
import { Flex } from "@chakra-ui/react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const TimeInput = ({ value, maxDate, minDate, onChange }) => {
  const uniqueId = useId();

  return (
    <Flex
      align="center"
      h="44px"
      border="1px solid"
      borderColor={value ? "#01ACF0" : "#C5C5CF"}
      bg={value ? "#F5FCFB" : "transparent"}
      borderRadius="8px"
      fontSize="14px"
      color="#000"
    >
      <DatePicker
        id={uniqueId}
        showMonthDropdown
        showYearDropdown
        maxDate={maxDate}
        minDate={minDate}
        dropdownMode="select"
        selected={value}
        onChange={onChange}
        showTimeSelect
        showTimeSelectOnly
        timeIntervals={15}
        timeCaption="Time"
        dateFormat="hh:mm aa"
      />
    </Flex>
  );
};

export default TimeInput;

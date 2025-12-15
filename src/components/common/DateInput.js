import React, { useId } from "react";
import { Flex } from "@chakra-ui/react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../../styles/custom.css";

const DateInput = ({ value, maxDate, minDate, onChange, }) => {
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
      w="100%"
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
        popperClassName="react-datepicker-popper"
      />
    </Flex>
  );
};

export default DateInput;

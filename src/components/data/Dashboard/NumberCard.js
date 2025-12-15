import { Box, Flex, Text } from "@chakra-ui/react";
import React from "react";

const NumberCard = ({ title, totalAmount, growthPercentage }) => {
  return (
    <Flex
      flexDir="column"
      bg="#FFFFFF"
      borderRadius="6px"
      boxShadow="0px 4px 4px 0px #00000040"
      py="15px"
      border="1px solid #B3B9C4"
    >
      <Flex flexDir="column" gap="10px">
        <Flex lineHeight="23px" flexDir="column" gap="5px" pl="10px">
          <Text fontSize="15px" fontWeight={400}>
            {title}
          </Text>
          <Text color="#444444" fontSize="24px" fontWeight={600}>
            {totalAmount}
          </Text>
        </Flex>
        <Flex
          align="center"
          justifyContent="space-between"
          gap="10px"
          px="10px"
        >
          <Flex
            bg={growthPercentage <= 0 ? "#ff4560" : "#4FD1C58A"}
            color={growthPercentage <= 0 ? "#444444" : "#067F71"}
            borderRadius="6px"
            fontSize="12px"
            p="3px 7px"
            gap="5px"
            minW="60px"
            align="center"
            justifyContent="center"
          >
            <Text>{growthPercentage >= 1 ? "↑" : "↓"}</Text>
            <Text>{growthPercentage}</Text>
          </Flex>
          <Text fontSize="10px" fontWeight={700} color="#A6AEBB">
            Compared to last month
          </Text>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default NumberCard;

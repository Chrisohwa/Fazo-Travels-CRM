import { Box, Flex, Text } from "@chakra-ui/react";

const ProgressBar = ({ percentage }) => {
  const getColor = (value) => {
    if (value >= 70) return "#3ac977";
    if (value >= 40) return "#01acf0";
    return "#ff5e5e"; 
  };

  return (
    <Flex align="center" w="100%" gap={2}>
      <Box
        w="100%"
        h="8px"
        bg="black"
        borderRadius="full"
        position="relative"
        overflow="hidden"
      >
        <Box
          h="100%"
          w={`${percentage}%`}
          bg={getColor(percentage)}
          borderRadius="full"
        />
      </Box>
      <Text
        fontSize="12px"
        fontWeight="bold"
        color={getColor(percentage)}
        minW="30px"
      >
        {percentage}%
      </Text>
    </Flex>
  );
};

export default ProgressBar;

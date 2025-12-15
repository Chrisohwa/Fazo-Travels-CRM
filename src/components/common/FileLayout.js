import React from "react";
import { Box, Flex, Skeleton, Text } from "@chakra-ui/react";
import { FaRegEye, FaRegFilePdf } from "react-icons/fa";

const FileLayout = ({ title, isLoading, fileUrl }) => {
  return isLoading ? (
    <Skeleton h="70px" borderRadius="8px" />
  ) : (
    <Box
      mb="12px"
      border="1px solid #D9DFEC"
      borderRadius="8px"
      p="8px"
      pb="16px"
    >
      <Text color="#091E42" fontWeight={600} lineHeight="20px">
        {title}
      </Text>

      <Flex mt="18px" justifyContent="space-between">
        <Flex align="center" gap="16px">
          <FaRegFilePdf color="#091E42" />
          <Text color="#42526D" fontWeight={500} fontSize="14px">
            {title}
          </Text>
        </Flex>

        <Flex align="center" gap="8px">
          <Flex
            align="center"
            gap="10px"
            onClick={() => window.open(fileUrl)}
            cursor="pointer"
          >
            <FaRegEye color="#505F79" />
            <Text color="#243757" fontSize="14px" fontWeight={500}>
              View
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Box>
  );
};

export default FileLayout;

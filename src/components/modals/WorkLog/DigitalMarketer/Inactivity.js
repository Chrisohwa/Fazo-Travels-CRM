import React, { useState } from "react";
import { Box, Flex, Button, Text, Image } from "@chakra-ui/react";
import ModalLayout from "../../ModalLayout";

const Inactivity = ({ isOpen, onClose, onPassOn }) => {
  return (
    <ModalLayout isOpen={isOpen} onClose={onClose}>
      <Box color="#444648" fontSize="10px" fontWeight={600} px="10px" >
        <Flex flexDir="column" gap="13px">
          <Flex flexDir="column">
            <Box>
              <Image src="/assets/inactivity.png" />
            </Box>
            <Flex flexDir="column" gap="5px">
              <Text color="#101828" fontSize="22px" fontWeight={400}>
                Inactivity
              </Text>
              <Text color="#667085" fontSize="16px" fontWeight={400}>
                You transaction is still pending. Do you want to continue or
                pass it on?
              </Text>
            </Flex>
          </Flex>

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
              Continue
            </Button>
            <Button
              w="full"
              py="17px"
              px="26px"
              borderRadius="4px"
              fontSize="14px"
              onClick={onPassOn}
            >
              Pass It On
            </Button>
          </Flex>
        </Flex>
      </Box>
    </ModalLayout>
  );
};

export default Inactivity;

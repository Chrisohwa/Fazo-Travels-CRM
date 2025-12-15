import React from "react";
import { Box, Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { clientsRoute } from "../../common/constants";

const ClientLayout = ({ children, title }) => {
  const navigate = useNavigate();

  return (
    <Box>
      <Flex borderBottom="2px solid #E2E5DC" w="full" align="center" gap="23px">
        {clientsRoute.map((item, i) => (
          <Box
            key={i}
            bg={title === item?.label ? "#F1F8FB" : "transparent"}
            py="11px"
            fontSize="12px"
            cursor="pointer"
            fontWeight={600}
            px="15px"
            onClick={() => navigate(item?.route)}
            _hover={{ color: "#080761" }}
            transition=".3s ease-in-out"
            borderBottom={title === item?.label ? "2px solid #080761" : "none"}
            color={title === item?.label ? "#444648" : "#949698"}
            borderRadius="6px"
          >
            {item?.label}
          </Box>
        ))}
      </Flex>

      <Box>
        {children}
      </Box>
    </Box>
  );
};

export default ClientLayout;

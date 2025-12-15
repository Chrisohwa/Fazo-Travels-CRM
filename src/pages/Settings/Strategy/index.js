import React, { useState } from "react";
import { Flex, Text, Box } from "@chakra-ui/react";
import { strategyRoute } from "../../../components/common/constants";
import StrategyAdopted from "./StrategyAdopted";
import ProbableProducts from "./ProbableProducts";
import SettingsLayout from "../../../components/data/Settings/SettingsLayout";

const index = () => {
  const [tab, setTab] = useState(strategyRoute[0].label);

  const renderStrategyTab = () => {
    switch (tab) {
      case "Probable Products":
        return <ProbableProducts />;
      case "Strategy Adopted":
        return <StrategyAdopted />;
      default:
        return <ProbableProducts />;
    }
  };

  return (
    <SettingsLayout title="Strategy">
      <Flex borderBottom="1px solid #E4E6E8" my="20px" bg="#F1F8FB" gap="50px">
        {strategyRoute.map((item, i) => (
          <Text
            key={i}
            textAlign="center"
            fontWeight={700}
            cursor="pointer"
            transition=".3s ease-in-out"
            _hover={{ color: "#000080" }}
            onClick={() => setTab(item?.label)}
            py="10px"
            fontSize="12px"
            px="16px"
            borderBottom={tab === item?.label ? "2px solid #01ACF0" : "none"}
            color={tab === item?.label ? "#000080" : "#ABABB6"}
          >
            {item?.label}
          </Text>
        ))}
      </Flex>

      <Box>{renderStrategyTab()}</Box>
    </SettingsLayout>
  );
};

export default index;


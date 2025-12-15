import React from "react";
import { Box, Grid, GridItem, Stack } from "@chakra-ui/react";
import AllCards from "./AllCards";
import BarlineChart from "../../components/data/Dashboard/BarLineChart";
import ActiveLead from "./ActiveLead";
import StaffPerformance from "./StaffPerformance";
import Notifications from "./Notifications";

const index = () => {
  return (
    <Stack spacing={4}>
      <Box>
        <AllCards />
      </Box>

      <Grid
        gridTemplateColumns={{ base: "repeat(1, 1fr)", md: "repeat(3, 1fr)" }}
        gridTemplateRows={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)" }}
        gap={4}
      >
        <GridItem colSpan={2}>
          <BarlineChart />
        </GridItem>
        <GridItem colSpan={1}>
          <Notifications />
        </GridItem>
        <GridItem colSpan={2} >
          <ActiveLead />
        </GridItem>
        <GridItem colSpan={1} >
          <StaffPerformance />
        </GridItem>
      </Grid>
    </Stack>
  );
};

export default index;

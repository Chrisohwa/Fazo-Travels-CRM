import React from "react";
import { Box, Tr, Td, Avatar, HStack, Text, Flex } from "@chakra-ui/react";
import DashboardTableFormat from "../../common/DashboardTableFormat";
import TableLoader from "../../loaders/TableLoader";
import NoData from "../../common/NoData";
import ProgressBar from "../../common/ProgressBar";
import { useGetAllStaffs } from "../../../services/query/account";

const ActiveLeadTable = ({
  headers,
  data,
  isLoading,
  pageNumber,
  pageCount,
  setPageNumber,
  startRow,
  endRow,
}) => {
  function formatDateToReadable(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const { data: staffs, isLoading: isStaff } = useGetAllStaffs(100, 1, "", {
    refetchOnWindowFocus: true,
  });

  return (
    <Box>
      {isLoading ? (
        <TableLoader />
      ) : data?.length ? (
        <DashboardTableFormat
          alignIndices={[]}
          header={headers}
          paginationValues={{
            startRow,
            endRow,
            total: data?.length,
            page: pageNumber,
            pageCount,
          }}
          useDefaultPagination
          onPageChange={(newPage) => setPageNumber(newPage)}
          minH="250px"
        >
          {data?.map((item, i) => (
            <Tr key={i} fontSize="10px" color="#091E42" fontWeight={400}>
              <Td>{item?.clientName}</Td>
              <Td>{item?.probableProduct}</Td>
              <Td>
                {(() => {
                  const matchedStaff = staffs?.data?.find(
                    (staff) =>
                      staff?.name?.toLowerCase() ===
                      item?.relationshipOfficer?.toLowerCase()
                  );
                  return matchedStaff?.profilePictureUrl ? (
                    <HStack spacing={2}>
                      <Avatar
                        size="sm"
                        src={matchedStaff?.profilePictureUrl}
                        name={matchedStaff?.fullName}
                      />
                      <Text>{matchedStaff?.fullName}</Text>
                    </HStack>
                  ) : (
                    <Text>{item?.relationshipOfficer}</Text>
                  );
                })()}
              </Td>

              <Td>
                <Flex w="full" justifyContent="center">{formatDateToReadable(item?.creationDate)}</Flex>
              </Td>
            </Tr>
          ))}
        </DashboardTableFormat>
      ) : (
        <NoData />
      )}
    </Box>
  );
};

export default ActiveLeadTable;

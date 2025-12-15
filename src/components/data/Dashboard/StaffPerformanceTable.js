
import { Box, Tr, Td } from "@chakra-ui/react";
import DashboardTableFormat from "../../common/DashboardTableFormat";
import TableLoader from "../../loaders/TableLoader";
import NoData from "../../common/NoData";

const StaffPerformanceTable = ({
  headers,
  data,
  isLoading,
  pageNumber,
  pageCount,
  setPageNumber,
  startRow,
  endRow,
}) => {
  return (
    <Box>
      {isLoading ? (
        <TableLoader />
      ) : data?.length ? (
        <DashboardTableFormat
          alignIndices={[3, 4]}
          header={headers}
          noPaginate={false}
          // paginationValues={{
          //   startRow,
          //   endRow,
          //   total: data?.totalCount,
          //   page: pageNumber,
          //   pageCount,
          // }}
          useDefaultPagination
          onPageChange={(newPage) => setPageNumber(newPage)}
          minH="300px"
        >
          {data?.map((item, i) => (
            <Tr key={i} fontSize="12px">
              <Td>
                {`${i + 1}.`}
                {item?.staffName}
              </Td>
              <Td textAlign="center">{item?.completedTasks}</Td>
            </Tr>
          ))}
        </DashboardTableFormat>
      ) : (
        <NoData />
      )}
    </Box>
  );
};

export default StaffPerformanceTable;

import React from "react";
import TableLoader from "../loaders/TableLoader";
import {
  Box,
  Flex,
  Text,
  Table,
  TableContainer,
  Tbody,
  Th,
  Thead,
  Tr,
  Skeleton,
} from "@chakra-ui/react";

const TableFormat = ({
  children,
  paginationValues,
  noPaginate = true,
  alignIndices = [],
  isLoading,
  header,
  onPageChange,
  minH,
  maxH,
}) => {
  return (
    <Box>
      <TableContainer maxH={maxH} minH={minH} overflowY="scroll">
        {isLoading ? (
          <Skeleton h="full" borderRadius="5px" />
        ) : (
          <Table>
            <Thead>
              <Tr>
                {header?.map((data, i) => (
                  <Th
                    textAlign={alignIndices.includes(i) ? "center" : "start"}
                    key={i}
                    pos="sticky"
                    top="0"
                    borderBottom="none"
                    zIndex="2"
                    fontFamily="Open Sans"
                    color="#080761"
                    fontSize="10px"
                    bg="#f5f6f7"
                    lineHeight="100%"
                    fontWeight={500}
                  >
                    {data}
                  </Th>
                ))}
              </Tr>
            </Thead>
            <Tbody>{children}</Tbody>
          </Table>
        )}
      </TableContainer>

      <Box mt="20px">
        {noPaginate && (
          <DefaultPagination
            total={paginationValues.total}
            startRow={paginationValues.startRow}
            endRow={paginationValues.endRow}
            page={paginationValues.page}
            pageCount={paginationValues.pageCount}
            onPageChange={onPageChange}
          />
        )}
      </Box>
    </Box>
  );
};

export default TableFormat;

const DefaultPagination = ({
  total,
  startRow,
  endRow,
  page,
  pageCount,
  onPageChange, 
}) => {
  const renderPageButton = (pageNumber) => (
    <Text
      key={pageNumber}
      _hover={{ color: "#000", bg: "#01ACF0" }}
      bg={page === pageNumber ? "#01ACF0" : "transparent"}
      cursor={page === pageNumber ? "default" : "pointer"}
      color={page === pageNumber ? "#000" : "#01ACF0"}
      w="16px"
      height="16px"
      borderRadius="3px"
      m="5px"
      textAlign="center"
      lineHeight="16px"
      fontSize="10px"
      onClick={() => {
        if (page !== pageNumber && onPageChange) {
          onPageChange(pageNumber);
        }
      }}
    >
      {pageNumber}
    </Text>
  );

  return (
    <Flex justifyContent="center" align="center" flexDir="column" w="full">
      <Flex
        flexDir={{ base: "column", md: "row" }}
        justifyContent="space-between"
        gap="32px"
        align="center"
        px="20px"
        pb={5}
        w="full"
      >
        <Text fontSize="14px" color="#242628" lineHeight="100%">
          Showing rows {startRow} to {endRow} of {total}
        </Text>

        <Flex
          bg="#242424"
          color="#01ACF0"
          justifyContent="space-between"
          align="center"
          borderRadius="16px"
          p="0px 25px"
        >
          {Array.from({ length: pageCount }, (_, i) => renderPageButton(i + 1))}
        </Flex>
      </Flex>
    </Flex>
  );
};

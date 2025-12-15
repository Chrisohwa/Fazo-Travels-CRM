import React from "react";
import TableLoader from "../loaders/TableLoader";
import {
  Box,
  Flex,
  Text,
  Select,
  Table,
  TableContainer,
  Tbody,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";


const PermTableFormat = ({
  children,
  isLoading,
  paginationValues,
  noPaginate = true,
  header,
  minH,
  maxH,
}) => {
  return (
    <Box bg="transparent" p="20px">
      <TableContainer
        maxH={maxH}
        minH={minH}
        overflowY="scroll"
        // sx={scrollBarStyle}
      >
        {isLoading ? (
          <TableLoader />
        ) : (
          <Table>
            <Thead>
              <Tr>
                {header?.map((data, i) => (
                  <Th
                    textAlign="start"
                    key={i}
                    bg="#F8FAFC"
                    pos="sticky"
                    top="0"
                    fontFamily="Open Sans"
                    zIndex="2"
                    color="#949698"
                    fontSize="9px"
                    textTransform="capitalize"
                    lineHeight="100%"
                    fontWeight={600}
                  >
                    {data?.label}
                  </Th>
                ))}
              </Tr>
            </Thead>
            <Tbody>{children}</Tbody>
          </Table>
        )}
      </TableContainer>

      <Box mt="40px">
        {noPaginate && (
          <DefaultPagination
            total={paginationValues.total}
            startRow={paginationValues.startRow}
            endRow={paginationValues.endRow}
            page={paginationValues.page}
            pageCount={paginationValues.pageCount}
            setLimit={paginationValues.setLimit}
            limit={paginationValues.limit}
            onNext={paginationValues.onNext}
            onPrevious={paginationValues.onPrevious}
          />
        )}
      </Box>
    </Box>
  );
};

export default PermTableFormat;

const DefaultPagination = ({
  total,
  startRow,
  endRow,
  page,
  pageCount,
  limit,
  setLimit,
  onNext,
  onPrevious,
}) => {
  return (
    <Flex justifyContent="center" align="center" flexDir="column" w="full">
      <Flex
        flexDir={{ base: "column", md: "row" }}
        justifyContent="center"
        gap="32px"
        align="center"
        pb={5}
      >
        <Text fontSize="14px" color="#242628" lineHeight="100%">
          Showing rows {startRow} to {endRow} of {total}
        </Text>

        <Flex gap="16px" align="center">
          <Flex
            opacity={page === 1 ? 0.5 : 1}
            onClick={onPrevious}
            cursor={page === 1 ? "" : "pointer"}
            align="center"
            gap="2px"
            color="#A4A6A8"
            fontSize="14px"
          >
            <IoIosArrowBack />
            <Text lineHeight="100%">Previous</Text>
          </Flex>

          <Flex align="center" gap="5px" color="#A4A6A8" fontSize="14px">
            <Flex
              bg="transparent"
              py="6px"
              px="8px"
              color="#242628"
              fontSize="14px"
              lineHeight="100%"
            >
              <Text>{page}</Text>
            </Flex>
          </Flex>

          <Flex
            opacity={page === pageCount || pageCount < page ? 0.5 : 1}
            onClick={onNext}
            cursor={page === pageCount || pageCount < page ? "" : "pointer"}
            align="center"
            gap="2px"
            color="#A4A6A8"
            fontSize="14px"
          >
            <IoIosArrowForward />
            <Text lineHeight="100%">Next</Text>
          </Flex>
        </Flex>

        <Select
          defaultValue={limit}
          w="fit-content"
          size="sm"
          bg="transparent"
          fontSize="14px"
          borderRadius={8}
          borderWidth={1}
          onChange={(e) => setLimit(e.target.value)}
        >
          {["25", "50", "100", "200"].map((dat, i) => (
            <option key={i} value={dat}>
              {dat}
            </option>
          ))}
        </Select>
      </Flex>
    </Flex>
  );
};

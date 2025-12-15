import { Box, Flex, Button } from "@chakra-ui/react";
import Filter from "../../../components/common/Filter";
import { useDisclosure } from "@chakra-ui/react";
import { MdAdd } from "react-icons/md";
import { useState } from "react";
import ProductTable from "../../../components/data/ClientMgt/ProductTable";
import CreateProduct from "../../../components/modals/ClientMgt/CreateProduct";
import StrategyTable from "../../../components/data/ClientMgt/StrategyTable";
import CreateStrategy from "../../../components/modals/ClientMgt/CreateStrategy";
import { useGetAllStrategy } from "../../../services/query/client";

const strategyAdopted = () => {
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const { data, isLoading, refetch } = useGetAllStrategy(pageSize, pageNumber, {
    refetchOnWindowFocus: true,
  });

  const headers = ["S/n", "Strategy", "description", "Target", "Action"];
  return (
    <Box>
      <CreateStrategy isOpen={isOpen} onClose={onClose} refetch={refetch} />
      <Box mt="35px" border="1px solid #D4D6D8" borderRadius="8px" p="24px">
        <Filter
          title="All Strategies"
          noSearch
          alt={
            <Flex align="center" gap="12px">
              <Button
                w="153px"
                fontSize="13px"
                display="flex"
                alignContent="center"
                gap="8px"
                onClick={onOpen}
              >
                Add Strategy
                <MdAdd size="20px" />
              </Button>
            </Flex>
          }
          fieldToCompare={headers}
          filtArray={filtArray}
          setFiltArray={setFiltArray}
        />

        <Box mt="16px">
          <StrategyTable
            data={data?.data}
            pageCount={pageCount}
            isLoading={isLoading}
            headers={headers}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
            startRow={startRow}
            endRow={endRow}
            pageSize={pageSize}
            refetch={refetch}
            setPageSize={setPageSize}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default strategyAdopted;

import { React, useState } from "react";
import {
  Box,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Td,
  Text,
  Tr,
} from "@chakra-ui/react";
import TableFormat from "../../common/TableFormat";
import TableLoader from "../../loaders/TableLoader";
import { IoIosArrowDown } from "react-icons/io";
import useCustomToast from "../../../utils/notifications";
import DeleteModal from "../../modals/DeleteModal";
import NoData from "../../common/NoData";
import { useDeleteStrategy } from "../../../services/query/client";
import UpdateStrategy from "../../modals/ClientMgt/UpdateStrategy";

const StrategyTable = ({
  headers,
  data,
  isLoading,
  pageNumber,
  pageCount,
  setPageNumber,
  startRow,
  endRow,
  pageSize,
  setPageSize,
  refetch,
}) => {
  const [deleteRow, setDeleteRow] = useState({ isOpen: false, id: null });
  const [updateRow, setUpdateRow] = useState({ isOpen: false, id: null });
  const openOption = (item, dat) => {
    dat.includes("Update")
      ? setUpdateRow({ isOpen: "Update", id: item?.id })
      : dat.includes("Delete") &&
        setDeleteRow({ isOpen: "Delete", id: item?.id });
  };

  const { errorToast, successToast } = useCustomToast();

    const { mutate: delMutate, isLoading: isDeleting } = useDeleteStrategy({
      onSuccess: (res) => {
        successToast(res?.message);
        refetch();
        setDeleteRow({ isOpen: false, id: null });
      },
      onError: (err) => {
        errorToast(
          err?.response?.data?.message || err?.message || "An Error occurred"
        );
      },
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    delMutate(deleteRow.id);
  };

  return (
    <Box>
      <DeleteModal
        isOpen={deleteRow.isOpen}
        onClose={() => setDeleteRow({ ...deleteRow, isOpen: false })}
        title="delete Strategy"
        subTitle="Are you sure you want to delete this strategy"
        handleSubmit={handleSubmit}
        isLoading={isDeleting}
      />
      <UpdateStrategy
        id={updateRow.id}
        isOpen={updateRow.isOpen}
        onClose={() => setUpdateRow({ ...updateRow, isOpen: false })}
        refetch={refetch}
        title={`${updateRow.isOpen} strategy`}
      />
      {isLoading ? (
        <TableLoader />
      ) : data?.length ? (
        <TableFormat
          alignIndices={[4]}
          header={headers}
          paginationValues={{
            startRow,
            endRow,
            total: data?.totalCount,
            page: pageNumber,
            pageCount,
            onNext: () =>
              pageCount < pageNumber
                ? null
                : pageNumber !== pageCount
                  ? setPageNumber(pageNumber + 1)
                  : null,
            onPrevious: () =>
              pageNumber !== 1 ? setPageNumber(pageNumber - 1) : null,
            setLimit: setPageSize,
            limit: pageSize,
          }}
          useDefaultPagination
        >
          {data?.map((item, i) => (
            <Tr key={i} fontSize="14px">
              <Td>{`${i + 1}.`}</Td>
              <Td>{item?.strategy}</Td>
              <Td>{item?.description}</Td>
              <Td>{item?.target}</Td>
              <Td textAlign="center">
                <Flex justifyContent="center" align="center">
                  <Menu>
                    <MenuButton as={Text} cursor="pointer">
                      <IoIosArrowDown size="18px" />
                    </MenuButton>
                    <MenuList
                      borderRadius="4px"
                      p="10px"
                      border="1px solid #F4F6F8"
                      boxShadow="0px 8px 16px 0px rgba(0, 0, 0, 0.08)"
                    >
                      {["Update", "Delete"]?.map((dat, i) => (
                        <MenuItem
                          key={i}
                          gap="12px"
                          borderRadius="2px"
                          mb="8px"
                          p="6px 8px"
                          _hover={{ bg: "#F4F6F8" }}
                          align="center"
                          fontWeight="500"
                          onClick={() => openOption(item, dat)}
                        >
                          {dat}
                        </MenuItem>
                      ))}
                    </MenuList>
                  </Menu>
                </Flex>
              </Td>
            </Tr>
          ))}
        </TableFormat>
      ) : (
        <NoData />
      )}
    </Box>
  );
};

export default StrategyTable;

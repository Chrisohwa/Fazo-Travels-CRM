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
import { viewDelete } from "../../common/constants";
import TableLoader from "../../loaders/TableLoader";
import { IoIosArrowDown } from "react-icons/io";
import useCustomToast from "../../../utils/notifications";
import DeleteModal from "../../modals/DeleteModal";
import { useDeleteDept } from "../../../services/query/settings";
import { formatDate } from "../../../utils/helpers";
import AddDept from "../../modals/AddDept";
import NoData from "../../common/NoData";

const DeptTable = ({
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
  const [show, setShow] = useState(false);
  const [selectedRow, setSelectedRow] = useState({ isOpen: false, id: null });

  const openOption = (item, dat) => {
    dat.includes("View")
      ? setShow(item)
      : dat.includes("Delete") &&
        setSelectedRow({ isOpen: true, id: item?.id });
  };

  const { errorToast, successToast } = useCustomToast();

  const { mutate: delMutate, isLoading: isDeleting } = useDeleteDept({
    onSuccess: (res) => {
      successToast(res?.message);
      refetch();
      setSelectedRow({ isOpen: false, id: null });
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    delMutate(selectedRow.id);
  };

  return (
    <Box mt="60px">
      <AddDept
        currentItem={show}
        isOpen={show}
        onClose={() => setShow(false)}
        refetch={refetch}
      />

      <DeleteModal
        isOpen={selectedRow.isOpen}
        onClose={() => setSelectedRow({ ...selectedRow, isOpen: false })}
        title="Delete Department"
        subTitle="Are you sure you want to delete this department"
        handleSubmit={handleSubmit}
        isLoading={isDeleting}
      />
      {isLoading ? (
        <TableLoader />
      ) : data?.data?.length ? (
        <TableFormat
          header={headers}
          alignIndices={[4]}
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
          {data?.data?.map((item, i) => (
            <Tr key={i} fontSize="14px">
              <Td>{item?.departmentName}</Td>
              <Td>{Number(item?.numberOfStaff)}</Td>
              <Td>{item.staffName || "N/A"}</Td>
              <Td>{formatDate(item?.creationDate)}</Td>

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
                      {viewDelete?.map((dat, i) => (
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

export default DeptTable;

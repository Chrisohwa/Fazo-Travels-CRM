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
import { formatDate } from "../../../utils/helpers";
import { viewDelete } from "../../common/constants";
import TableLoader from "../../loaders/TableLoader";
import { IoIosArrowDown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import useCustomToast from "../../../utils/notifications";
import DeleteModal from "../../modals/DeleteModal";
import NoData from "../../common/NoData";
import { useDeleteClient } from "../../../services/query/client";

const LeadTable = ({
  headers,
  data,
  isLoading,
  refetchLead,
  pageNumber,
  pageCount,
  setPageNumber,
  startRow,
  endRow,
  pageSize,
  setPageSize,
  refetch,
}) => {
  const [selectedRow, setSelectedRow] = useState({ isOpen: false, id: null });
  const navigate = useNavigate();
  const openOption = (item, dat) => {
    dat.includes("View")
      ? navigate(`/client-mgt/leads/${item?.leadId}`)
      : dat.includes("Delete") &&
        setSelectedRow({ isOpen: "delete", id: item?.leadId });
  };

  const { errorToast, successToast } = useCustomToast();

  const { mutate: delMutate, isLoading: isDeleting } = useDeleteClient({
    onSuccess: (res) => {
      successToast(res?.message);
      refetch();
      refetchLead();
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
    <Box>
      <DeleteModal
        isOpen={selectedRow.isOpen}
        onClose={() => setSelectedRow({ ...selectedRow, isOpen: false })}
        title="Delete Lead"
        subTitle="Are you sure you want to delete this lead"
        handleSubmit={handleSubmit}
        isLoading={isDeleting}
      />
      {isLoading ? (
        <TableLoader />
      ) : data?.data?.length ? (
        <TableFormat
          alignIndices={[5]}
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
          {data?.data?.map((item, i) => (
            <Tr key={i} fontSize="14px">
              <Td>{formatDate(item?.creationDate) || "N/A"}</Td>
              <Td>{item?.relationshipOfficer}</Td>
              <Td>{item?.clientName}</Td>
              <Td>{item?.clientEmail}</Td>
              <Td>{item?.clientNumber}</Td>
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

export default LeadTable;

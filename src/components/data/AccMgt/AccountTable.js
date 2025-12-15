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
import { useNavigate } from "react-router-dom";
import { useDeleteAccount } from "../../../services/query/acctMgt";
import useCustomToast from "../../../utils/notifications";
import DeleteModal from "../../modals/DeleteModal";
import NoData from "../../common/NoData";
import { formatToShortDate } from "../../../utils/helpers";

const AccountTable = ({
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
  const [selectedRow, setSelectedRow] = useState({ isOpen: false, id: null });
  const navigate = useNavigate();
  const openOption = (item, dat) => {
    dat.includes("View")
      ? navigate(`/account-mgt/${item?.dataId}`)
      : dat.includes("Delete") &&
        setSelectedRow({ isOpen: "delete", id: item?.dataId });
  };

  const getFilteredOptions = (status) => {
    let options = ["View", "Delete"];
    return options;
  };

  function formatNumberWithCommas(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  const { errorToast, successToast } = useCustomToast();
  const { mutate: delMutate, isLoading: isDeleting } = useDeleteAccount({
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
      <DeleteModal
        isOpen={selectedRow.isOpen}
        onClose={() => setSelectedRow({ ...selectedRow, isOpen: false })}
        title={`${selectedRow.isOpen} Account Log`}
        subTitle={`Are you sure you want to ${selectedRow.isOpen === "resend" ? "resend this invite" : `${selectedRow.isOpen} this log`}?`}
        handleSubmit={handleSubmit}
        isLoading={isDeleting}
      />
      {isLoading ? (
        <TableLoader />
      ) : data?.data?.length ? (
        <TableFormat
          alignIndices={[2, 3, 4]}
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
              <Td>{formatToShortDate(item?.creationDate)}</Td>
              <Td>{item?.streams}</Td>
              <Td>{item?.company}</Td>
              {/* <Td>{item?.relationshipOfficer}</Td> */}
              <Td>{formatNumberWithCommas(item?.transactionAmount)}</Td>
              <Td>{formatNumberWithCommas(item?.amountRemitted)}</Td>
              <Td>{formatNumberWithCommas(item?.revenueCommission)}</Td>
              <Td>{item?.revenueAfterTax}</Td>
              <Td>{item?.bank}</Td>
              <Td>{item?.operationOfficer}</Td>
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
                      {getFilteredOptions(item?.status)?.map((dat, i) => (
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

export default AccountTable;

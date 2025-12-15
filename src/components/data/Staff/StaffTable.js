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
import { TeamStatus } from "../../common/constants";
import TableLoader from "../../loaders/TableLoader";
import { IoIosArrowDown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import {
  useDeactivateStaff,
  useDeleteStaff,
  useReactivateStaff,
  useResendInvite,
} from "../../../services/query/account";
import useCustomToast from "../../../utils/notifications";
import DeleteModal from "../../modals/DeleteModal";
import NoData from "../../common/NoData";

const StaffTable = ({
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
      ? navigate(`/staff/${item?.id}`)
      : dat.includes("Activate")
        ? setSelectedRow({ isOpen: "activate", id: item?.id })
        : dat.includes("Deactivate")
          ? setSelectedRow({ isOpen: "deactivate", id: item?.id })
          : dat.includes("Resend Invite")
            ? setSelectedRow({ isOpen: "resend", id: item?.email })
            : dat.includes("Delete") &&
              setSelectedRow({ isOpen: "delete", id: item?.id });
  };

  const getFilteredOptions = (status) => {
    let options = ["View", "Delete"];

    if (status === "Inactive") {
      options.push("Activate");
    } else if (status === "Active") {
      options.push("Deactivate");
    }

    if (status === "Pending") {
      options.push("Resend Invite");
    }

    return options;
  };

  const { errorToast, successToast } = useCustomToast();

  const { mutate: delMutate, isLoading: isDeleting } = useDeleteStaff({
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

  const { mutate: deactivateMutate, isLoading: isDeactivate } =
    useDeactivateStaff({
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

  const { mutate: reactivateMutate, isLoading: isReactivate } =
    useReactivateStaff({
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

  const { mutate: resendMutate, isLoading: isResend } = useResendInvite({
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
    if (selectedRow.isOpen === "deactivate") {
      deactivateMutate(selectedRow.id);
    } else if (selectedRow.isOpen === "activate") {
      reactivateMutate(selectedRow.id);
    } else if (selectedRow.isOpen === "resend") {
      resendMutate((selectedRow.id));
    } else {
      delMutate(selectedRow.id);
    }
  };

  return (
    <Box mt="60px">
      <DeleteModal
        isOpen={selectedRow.isOpen}
        onClose={() => setSelectedRow({ ...selectedRow, isOpen: false })}
        title={
          selectedRow.isOpen === "resend"
            ? "Resend Invite"
            : `${selectedRow.isOpen} User`
        }
        subTitle={`Are you sure you want to ${selectedRow.isOpen === "resend" ? "resend this invite" : `${selectedRow.isOpen} this user`}?`}
        handleSubmit={handleSubmit}
        isLoading={
          isDeleting || isResend || isDeactivate || isResend || isReactivate
        }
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
              <Td>{item?.name}</Td>
              <Td>{item?.role}</Td>
              <Td>
                <Flex align="center" w="full" justifyContent="center">
                  <Flex
                    color={
                      TeamStatus.find(
                        (dat) =>
                          dat.name?.toLowerCase() ===
                          item?.status?.toLowerCase()
                      )?.color || ""
                    }
                    bg={
                      TeamStatus.find(
                        (dat) =>
                          dat.name?.toLowerCase() ===
                          item?.status?.toLowerCase()
                      )?.bg || ""
                    }
                    justifyContent={"center"}
                    alignItems="center"
                    py="5px"
                    px="16px"
                    textTransform="capitalize"
                    borderRadius="4px"
                  >
                    {item?.status?.toLowerCase()}
                  </Flex>
                </Flex>
              </Td>
              <Td textAlign="center">
                {formatDate(item?.creationDate) || "N/A"}
              </Td>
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

export default StaffTable;

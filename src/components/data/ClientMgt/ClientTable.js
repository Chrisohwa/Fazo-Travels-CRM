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
import { ClientStatus } from "../../common/constants";
import TableLoader from "../../loaders/TableLoader";
import { IoIosArrowDown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import useCustomToast from "../../../utils/notifications";
import DeleteModal from "../../modals/DeleteModal";
import NoData from "../../common/NoData";
import {
  useDeactivateClient,
  useDeleteClient,
  useReactivateClient,
} from "../../../services/query/client";

const ClientTable = ({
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
  const [reason, setReason] = useState("");
  const navigate = useNavigate();
  const openOption = (item, dat) => {
    dat.includes("View")
      ? (sessionStorage.setItem("clientName", item?.clientName),
        navigate(`/client-mgt/leads/${item?.leadId}`))
      : dat.includes("Activate")
        ? setSelectedRow({ isOpen: "activate", id: item?.leadId })
        : dat.includes("Deactivate")
          ? setSelectedRow({ isOpen: "deactivate", id: item?.leadId })
          : dat.includes("Delete") &&
            setSelectedRow({ isOpen: "delete", id: item?.leadId });
  };

  const getFilteredOptions = (status) => {
    let options = ["View", "Delete"];

    if (status === "Inactive" || status === "Dormant") {
      options.push("Activate");
    } else if (status === "Active") {
      options.push("Deactivate");
    }

    return options;
  };

  const { errorToast, successToast } = useCustomToast();
  const { mutate: delMutate, isLoading: isDeleting } = useDeleteClient({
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
    useDeactivateClient({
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
    useReactivateClient({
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
      deactivateMutate({ query: selectedRow.id, body: { reason } });
    } else if (selectedRow.isOpen === "activate") {
      reactivateMutate(selectedRow.id);
    } else {
      delMutate(selectedRow.id);
    }
  };

  return (
    <Box>
      <DeleteModal
        reason={reason}
        setReason={setReason}
        isOpen={selectedRow.isOpen}
        onClose={() => setSelectedRow({ ...selectedRow, isOpen: false })}
        title={`${selectedRow.isOpen} Client`}
        subTitle={`Are you sure you want to ${selectedRow.isOpen} this client`}
        handleSubmit={handleSubmit}
        isLoading={isDeleting || isDeactivate || isReactivate}
      />
      {isLoading ? (
        <TableLoader />
      ) : data?.data?.length ? (
        <TableFormat
          alignIndices={[3, 4]}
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
              <Td>{item?.clientName}</Td>
              <Td>{item?.clientEmail}</Td>
              <Td>{item?.clientNumber}</Td>
              <Td>
                <Flex
                  align="center"
                  w="full"
                  fontSize="12px"
                  fontWeight={600}
                  justifyContent="center"
                >
                  <Flex
                    color={
                      ClientStatus.find(
                        (dat) =>
                          dat.name?.toLowerCase() ===
                          item?.status?.toLowerCase()
                      )?.color || ""
                    }
                    bg={
                      ClientStatus.find(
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

export default ClientTable;

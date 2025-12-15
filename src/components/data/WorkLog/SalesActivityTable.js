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
import NoData from "../../common/NoData";
import DeleteModal from "../../modals/DeleteModal";
import {
  useDeleteSales,
  useUpdateSalesOfficer,
  useUpdateSalesStatus,
} from "../../../services/query/workLog";
import { useGetAllStaffs } from "../../../services/query/account";
import ViewSalesActivityLog from "../../modals/WorkLog/SalesActivity/ViewSalesActivityLog";
import ChangeStatusOrAssign from "../../modals/ChangeStatusOrAssign";
import useCustomToast from "../../../utils/notifications";
import { workLogStatus } from "../../common/constants";

const SalesActivityTable = ({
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
  const { errorToast, successToast } = useCustomToast();
  const [selectedRowChangeStatus, setSelectedRowChangeStatus] = useState({
    isOpen: false,
    id: null,
  });
  const [selectedRowView, setSelectedRowView] = useState({
    isOpen: false,
    id: null,
  });
  const [selectedRowDelete, setSelectedRowDelete] = useState({
    isOpen: false,
    id: null,
  });

  const [reason, setReason] = useState("");
  const getFilteredOptions = (status) => {
    let options = ["View", "Change Status", "Pass On", "Delete", "Activities"];

    if (status === "completed") {
      options = options.filter(
        (option) => option !== "Change Status" && option !== "Pass On"
      );
    }
    return options;
  };

  const statusValues = [
    { id: "completed", name: "Completed"},
    { id: "pending", name: "Pending"},
  ];

  const { data: staffs, isLoading: isStaff } = useGetAllStaffs(100, 1, "", {
    refetchOnWindowFocus: true,
  });

  const openOption = (item, dat) => {
    dat.includes("View")
      ? setSelectedRowView({ isOpen: "View", id: item?.id })
      : dat.includes("Change Status")
        ? setSelectedRowChangeStatus({
            isOpen: "Change Status",
            id: item?.id,
            service: item?.service,
          })
        : dat.includes("Pass On")
          ? setSelectedRowChangeStatus({
              isOpen: "Pass on",
              id: item?.id,
              service: item?.service,
            })
          : dat.includes("Delete")
            ? setSelectedRowDelete({ isOpen: "delete", id: item?.id })
            : dat.includes("Activities") &&
              setSelectedRowView({
                isOpen: "Activities",
                id: item?.id,
              });
  };
  const { mutate: delMutate, isLoading: isDeleting } = useDeleteSales({
    onSuccess: (res) => {
      successToast(res?.message);
      refetch();
      setSelectedRowDelete({ isOpen: false, id: null });
    },
    onError: (err) => {
      errorToast(
        err?.response?.data?.message || err?.message || "An Error occurred"
      );
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    delMutate(selectedRowDelete.id);
  };

  return (
    <Box>
      <ChangeStatusOrAssign
        isOpen={selectedRowChangeStatus.isOpen}
        onClose={() =>
          setSelectedRowChangeStatus({
            ...selectedRowChangeStatus,
            isOpen: false,
          })
        }
        title={`${selectedRowChangeStatus.isOpen}`}
        passOnData={staffs?.data}
        statusValues={statusValues}
        isLoading={isStaff}
        operationId={selectedRowChangeStatus.id}
        serviceTypeName="finance"
        statusMutationHook={useUpdateSalesStatus}
        assignOfficerMutationHook={useUpdateSalesOfficer}
        refetch={refetch}
      />
      <DeleteModal
        reason={reason}
        setReason={setReason}
        isOpen={selectedRowDelete.isOpen}
        onClose={() =>
          setSelectedRowDelete({ ...selectedRowDelete, isOpen: false })
        }
        title={`${selectedRowDelete.isOpen} Log`}
        subTitle={`Are you sure you want to ${selectedRowDelete.isOpen} this log`}
        handleSubmit={handleSubmit}
        isLoading={isDeleting}
      />

      <ViewSalesActivityLog
        isOpen={selectedRowView.isOpen}
        onClose={() =>
          setSelectedRowView({ ...selectedRowView, isOpen: false })
        }
        title={`${selectedRowView.isOpen}`}
        id={selectedRowView?.id}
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
            total: data?.data?.length,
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
            <Tr key={i} fontSize="12px">
              <Td>{item?.staffName}</Td>
              <Td>{item?.product}</Td>
              <Td>{item?.source}</Td>
              <Td>{item?.strategyAdopted}</Td>
              <Td>{item?.companyIndividual}</Td>
              {/* <Td>{item?.onboardingStatus}</Td> */}
              <Td>{item?.capacity}</Td>
              <Td>{item?.variance}</Td>
              <Td>{item?.reasonForVariance}</Td>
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
                      workLogStatus.find(
                        (dat) => dat.name.toLowerCase() == item?.status.toLowerCase()
                      )?.color || ""
                    }
                    bg={
                      workLogStatus.find(
                        (dat) => dat.name.toLowerCase() == item?.status.toLowerCase()
                      )?.bg || ""
                    }
                    justifyContent={"center"}
                    alignItems="center"
                    py="5px"
                    px="16px"
                    textTransform="capitalize"
                    borderRadius="4px"
                  >
                    {item?.status}
                  </Flex>
                </Flex>
              </Td>
              <Td textAlign="center">
                <Flex align="center" fontSize="14px">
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
                      {getFilteredOptions(item.status).map((dat, index) => (
                        <MenuItem
                          key={index}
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

export default SalesActivityTable;

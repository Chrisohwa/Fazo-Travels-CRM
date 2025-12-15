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
import NoData from "../../common/NoData";
import { useDeleteService } from "../../../services/query/client";
import { formatDate } from "../../../utils/helpers";
import ViewFlight from "../../modals/Services/ViewFlight";
import ViewVisa from "../../modals/Services/ViewVisa";
import ViewProtocol from "../../modals/Services/ViewProtocol";
import ViewPackage from "../../modals/Services/ViewPackage";
import ViewAccommodation from "../../modals/Services/ViewAccommodation";

const ServiceTable = ({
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
  const [openDrawer, setOpenDrawer] = useState(false);
  const [id, setId] = useState("");
  const [selectedRow, setSelectedRow] = useState({ isOpen: false, id: null });
  const [reason, setReason] = useState("");
  const openOption = (item, dat) => {
    if (dat.includes("View")) {
      setId(item?.id);
      if (item?.serviceName === "Flight") {
        setOpenDrawer("Flight");
      } else if (item?.serviceName === "Visa") {
        setOpenDrawer("Visa");
      } else if (item?.serviceName === "Accommodation") {
        setOpenDrawer("Accommodation");
      } else if (item?.serviceName === "Protocol") {
        setOpenDrawer("Protocol");
      } else {
        setOpenDrawer("Package");
      }
    } else if (dat.includes("Delete")) {
      setSelectedRow({ isOpen: "delete", id: item?.id });
    }
  };

  const { errorToast, successToast } = useCustomToast();
  const { mutate: delMutate, isLoading: isDeleting } = useDeleteService({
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
    <Box>
      <ViewFlight
        id={id}
        isOpen={openDrawer === "Flight"}
        isTrue={openDrawer === "Flight"}
        onClose={() => setOpenDrawer(false)}
      />
      <ViewVisa
        id={id}
        isOpen={openDrawer === "Visa"}
        isTrue={openDrawer === "Visa"}
        onClose={() => setOpenDrawer(false)}
      />
      <ViewProtocol
        id={id}
        isOpen={openDrawer === "Protocol"}
        isTrue={openDrawer === "Protocol"}
        onClose={() => setOpenDrawer(false)}
      />
      <ViewAccommodation
        id={id}
        isOpen={openDrawer === "Accommodation"}
        isTrue={openDrawer === "Accommodation"}
        onClose={() => setOpenDrawer(false)}
      />
      <ViewPackage
        id={id}
        isOpen={openDrawer === "Package"}
        isTrue={openDrawer === "Package"}
        onClose={() => setOpenDrawer(false)}
      />
      <DeleteModal
        reason={reason}
        setReason={setReason}
        isOpen={selectedRow.isOpen}
        onClose={() => setSelectedRow({ ...selectedRow, isOpen: false })}
        title="Delete Service"
        subTitle="Are you sure you want to delete this service"
        handleSubmit={handleSubmit}
        isLoading={isDeleting}
      />
      {isLoading ? (
        <TableLoader />
      ) : data?.data?.length ? (
        <TableFormat
          alignIndices={[3]}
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
              <Td>{formatDate(item?.creationDate)}</Td>
              <Td>{item?.serviceName}</Td>
              <Td>{item?.operationOfficer}</Td>

              <Td>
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

export default ServiceTable;

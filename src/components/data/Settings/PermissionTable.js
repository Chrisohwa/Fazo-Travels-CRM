import { React, useState } from "react";
import {
  Box,
  Td,
  Tr,
  Flex,
  Text,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { MdOutlineMoreHoriz } from "react-icons/md";
import PermTableFormat from "../../common/PremTableFormat";
import { useDeletePermission } from "../../../services/query/settings";
import DeleteModal from "../../modals/DeleteModal";
import { useNavigate } from "react-router-dom";

const PermissionTable = ({ data, formatModuleName, header }) => {
  // const [selectedRowDelete, setSelectedRowDelete] = useState({
  //   isOpen: false,
  //   id: null,
  // });
  // const [reason, setReason] = useState("");
  // const navigate = useNavigate();
  // const openOption = (item, dat) => {
  //   dat.includes("Edit")
  //     ? navigate(`/settings/permissions/${item?.id}`)
  //     : dat.includes("Delete") &&
  //       setSelectedRowDelete({
  //         isOpen: "delete",
  //         id: item?.id,
  //       });
  // };

  // const { mutate: delMutate, isLoading: isDeleting } = useDeletePermission({
  //   onSuccess: (res) => {
  //     successToast(res?.message);
  //     refetch();
  //     setSelectedRowDelete({ isOpen: false, id: null });
  //   },
  //   onError: (err) => {
  //     errorToast(
  //       err?.response?.data?.message || err?.message || "An Error occurred"
  //     );
  //   },
  // });

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   delMutate(selectedRowDelete.id);
  // };

  return (
    <Box>
      {/* <DeleteModal
        reason={reason}
        setReason={setReason}
        isOpen={selectedRowDelete.isOpen}
        onClose={() =>
          setSelectedRowDelete({ ...selectedRowDelete, isOpen: false })
        }
        title={`${selectedRowDelete.isOpen} Permission`}
        subTitle={`Are you sure you want to ${selectedRowDelete.isOpen} this Permission`}
        handleSubmit={handleSubmit}
        isLoading={isDeleting}
      /> */}

      <PermTableFormat
        noPaginate={false}
        header={header}
        opt
        alignFirstHeader
        alignSecondHeader
      >
        {data?.data?.map((dept, i) => (
          <Tr
            key={i}
            color="#646668"
            fontWeight={600}
            fontSize="11px"
            lineHeight="100%"
          >
            <Td>{dept?.action}</Td>
            <Td>{formatModuleName(dept?.name)}</Td>
            {/* <Td textAlign="center">
              <Flex align="center" fontSize="14px">
                <Menu>
                  <MenuButton as={Text} cursor="pointer">
                    <MdOutlineMoreHoriz size="18px" />
                  </MenuButton>
                  <MenuList
                    borderRadius="4px"
                    p="10px"
                    border="1px solid #F4F6F8"
                    boxShadow="0px 8px 16px 0px rgba(0, 0, 0, 0.08)"
                  >
                    {["Delete", "Edit"].map((dat, index) => (
                      <MenuItem
                        key={index}
                        gap="12px"
                        borderRadius="2px"
                        mb="8px"
                        p="6px 8px"
                        _hover={{ bg: "#F4F6F8" }}
                        align="center"
                        fontWeight="500"
                        onClick={() => openOption(dept, dat)}
                      >
                        {dat}
                      </MenuItem>
                    ))}
                  </MenuList>
                </Menu>
              </Flex>
            </Td> */}
          </Tr>
        ))}
      </PermTableFormat>
    </Box>
  );
};

export default PermissionTable;

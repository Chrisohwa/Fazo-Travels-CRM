import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from "@chakra-ui/react";
import Filter from "../../components/common/Filter";
import { MdAdd } from "react-icons/md";
import ClientLayout from "../../components/data/ClientMgt/ClientLayout";
import { useGetClientServices } from "../../services/query/client";
import ServiceTable from "../../components/data/ClientMgt/ServiceTable";
import { useNavigate, useParams } from "react-router-dom";
import GoBack from "../../components/common/GoBackTab";
import { GoChevronRight } from "react-icons/go";
import AddVisa from "../../components/modals/Services/AddVisa";
import AddFlight from "../../components/modals/Services/AddFlight";
import { getUserIdFromToken } from "../../utils/jwtEmail";
import { useGetUser } from "../../services/query/account";
import AddProtocol from "../../components/modals/Services/AddProtocol";
import AddAccommodation from "../../components/modals/Services/AddAccommodation";
import AddPackage from "../../components/modals/Services/AddPackage";
import { applyFilters } from "../../utils/helpers";

const Services = () => {
  const { id } = useParams();
  const [handleOpen, setHandleOpen] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [filtArray, setFiltArray] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [startRow, setStartRow] = useState(1);
  const [endRow, setEndRow] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [pageCount, setPageCount] = useState(1);
  const userId = getUserIdFromToken();
  const { data: userData } = useGetUser(userId);
  const headers = ["Date", "Service", "Operation Officer", "Actions"];
  const filterColumns = ["Operation Officer", "Service", "creationDate"];

  const { data, isLoading, refetch } = useGetClientServices(
    id,
    pageSize,
    pageNumber,
    {
      refetchOnWindowFocus: true,
    }
  );

  useEffect(() => {
    refetch();
  }, []);

  useEffect(() => {
    setPageNumber(1);
  }, [pageSize]);

  useEffect(() => {
    if (!data) {
      return;
    }

    const currentPage = pageNumber;
    const itemsPerPage = pageSize;
    const totalItems = data?.totalCount;
    const pageCount = data?.totalCount / pageSize;

    setPageCount(pageCount);
    const currentStartRow = (currentPage - 1) * itemsPerPage + 1;
    const currentEndRow = Math.min(currentPage * itemsPerPage, totalItems);

    setStartRow(currentStartRow);
    setEndRow(currentEndRow);
  }, [data, pageNumber, pageSize]);


  const fieldMap = {
    "Operation Officer": "operationOfficer",
    Service: "serviceName",
    creationDate: "creationDate",
  };
  
    useEffect(() => {
      const filtered = applyFilters(data?.data, filtArray, fieldMap);
      setFilteredData(filtered);
    }, [filtArray, data?.data]);

  return (
    <ClientLayout title="Clients">
      <AddFlight
        refetch={refetch}
        leadId={id}
        operationOfficer={userData?.data?.name}
        isOpen={openDrawer === "Flight"}
        onClose={() => setOpenDrawer(false)}
      />
      <AddVisa
        refetch={refetch}
        leadId={id}
        operationOfficer={userData?.data?.name}
        isOpen={openDrawer === "Visa Services"}
        onClose={() => setOpenDrawer(false)}
      />
      <AddProtocol
        refetch={refetch}
        leadId={id}
        operationOfficer={userData?.data?.name}
        isOpen={openDrawer === "Protocol Services"}
        onClose={() => setOpenDrawer(false)}
      />
      <AddAccommodation
        refetch={refetch}
        leadId={id}
        operationOfficer={userData?.data?.name}
        isOpen={openDrawer === "Accommodation"}
        onClose={() => setOpenDrawer(false)}
      />
      <AddPackage
        refetch={refetch}
        leadId={id}
        operationOfficer={userData?.data?.name}
        isOpen={openDrawer === "Package"}
        onClose={() => setOpenDrawer(false)}
      />
      <Box my="28px">
        <GoBack />
      </Box>

      <Box mt="35px" border="1px solid #D4D6D8" borderRadius="8px" p="24px">
        <Filter
          title="All Services"
          alt={
            <>
              <Button
                w="153px"
                fontSize="13px"
                display="flex"
                alignContent="center"
                onClick={setHandleOpen}
                gap="8px"
              >
                New Service
                <MdAdd size="20px" />
              </Button>
              <Menu isOpen={handleOpen} onClose={() => setHandleOpen(false)}>
                <MenuButton as="div" cursor="pointer" pl="15px" />

                <MenuList
                  borderRadius="4px"
                  p="10px"
                  border="1px solid #F4F6F8"
                  boxShadow="0px 8px 16px 0px rgba(0, 0, 0, 0.08)"
                  color="#080761"
                  placement="Right"
                  offset={[10, 5]}
                  fontSize="14px"
                >
                  {[
                    "Flight",
                    "Visa Services",
                    "Protocol Services",
                    "Accommodation",
                    "Package",
                  ].map((item, i) => (
                    <MenuItem
                      key={i}
                      onMouseEnter={() => setHoverIndex(i)}
                      onMouseLeave={() => setHoverIndex(null)}
                      align="center"
                      justifyContent="space-between"
                      onClick={() => setOpenDrawer(item)}
                    >
                      {item} {hoverIndex === i && <GoChevronRight />}
                    </MenuItem>
                  ))}
                </MenuList>
              </Menu>
            </>
          }
          fieldToCompare={filterColumns}
          filtArray={filtArray}
          setFiltArray={setFiltArray}
        />
        <Box mt="16px">
          <ServiceTable
            data={{ ...data, data: filteredData }}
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
    </ClientLayout>
  );
};

export default Services;

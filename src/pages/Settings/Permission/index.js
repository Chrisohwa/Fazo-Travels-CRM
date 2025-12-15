import { React, useState, useEffect } from "react";
import { Box, Flex, Text, Button } from "@chakra-ui/react";
import TableLoader from "../../../components/loaders/TableLoader";
import PermissionTable from "../../../components/data/Settings/PermissionTable";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import SettingsLayout from "../../../components/data/Settings/SettingsLayout";
import { useGetPermissions } from "../../../services/query/settings";
import { MdAdd } from "react-icons/md";
import Filter from "../../../components/common/Filter";
import { PRIVATE_PATHS } from "../../../routes/constants";
import { useNavigate } from "react-router-dom";

const index = () => {
  const [filtArray, setFiltArray] = useState([]);

  const header = [
    { label: "Permission Type", value: "" },
    { label: "Description", value: "" },
    // { label: "Action", value: "" },
  ];

  const { data, isLoading, refetch } = useGetPermissions({
    refetchOnWindowFocus: true,
  });

  function formatModuleName(moduleName) {
    return moduleName
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/^./, (char) => char.toUpperCase())
      .trim();
  }

  const permissionsData = data?.data ?? [];

  const permissionsByTableName = permissionsData.reduce((acc, permission) => {
    const { module } = permission;
    const formattedModule = formatModuleName(module);
    if (!acc[formattedModule]) {
      acc[formattedModule] = [];
    }
    acc[formattedModule].push(permission);
    return acc;
  }, {});

  Object.keys(permissionsByTableName).forEach((module) => {
    permissionsByTableName[module].sort((a, b) => a.name.localeCompare(b.name));
  });

  const initialOpenSections = Object.keys(permissionsByTableName).reduce(
    (acc, module) => {
      acc[module] = false;
      return acc;
    },
    {}
  );

  const [openSections, setOpenSections] = useState(initialOpenSections);

  useEffect(() => {
    const initialOpenSections = Object.keys(permissionsByTableName).reduce(
      (acc, module) => {
        acc[module] = false; // Set all sections to false (closed) when data changes
        return acc;
      },
      {}
    );
    setOpenSections(initialOpenSections);
  }, [data]);

  const toggleSection = (module) => {
    setOpenSections((prev) => ({
      ...prev,
      [module]: !prev[module],
    }));
  };
  const navigate = useNavigate();
  return (
    <SettingsLayout title="Permissions">
      <Box>
        {isLoading ? (
          <TableLoader />
        ) : (
          Object.keys(permissionsByTableName).map((module, i) => (
            <Box key={i} borderBottom="1px solid #D4D6D8" pb="20px">
              <Flex
                mb="20px"
                pt="15px"
                color="#646668"
                align="center"
                justifyContent="space-between"
                onClick={() => toggleSection(module)}
                cursor="pointer"
              >
                <Text
                  fontSize="12px"
                  textTransform="capitalize"
                  fontWeight={500}
                >
                  {module?.toLowerCase().replace(/_/g, " ")}
                </Text>
                {openSections[module] ? (
                  <IoIosArrowDown />
                ) : (
                  <IoIosArrowForward />
                )}
              </Flex>

              {openSections[module] && (
                <PermissionTable
                  formatModuleName={formatModuleName}
                  data={{ data: permissionsByTableName[module] }}
                  header={header}
                />
              )}
            </Box>
          ))
        )}
      </Box>
    </SettingsLayout>
  );
};

export default index;

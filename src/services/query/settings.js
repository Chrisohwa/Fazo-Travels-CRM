import { useMutation, useQuery } from "react-query";
import {
  addDept,
  getRoles,
  addRole,
  deactivateAdmin,
  deleteAdmin,
  deleteDept,
  editDept,
  getDepts,
  getPermissions,
  getRole,
  updateRole,
  addPermission,
  deletePermission,
  getPermission,
  updatePermission,
  deleteRole,
} from "../api/settings";

const useDataQuery = (queryFn, queryKey, queryParam = null, options = {}) => {
  const { data, isLoading, refetch, isSuccess } = useQuery(
    queryParam ? [queryKey, queryParam] : [queryKey],
    () => queryFn(...(Array.isArray(queryParam) ? queryParam : [queryParam])),
    {
      enabled: options.enabled ?? !!queryParam,
      ...options,
    }
  );
  return { data, isLoading, refetch, isSuccess };
};

const useDataMutation = (mutationFn, mutationKey, options = {}) => {
  const { mutate, isLoading, data } = useMutation(mutationFn, {
    mutationKey,
    ...options,
  });
  return { mutate, isLoading, data };
};

export const useGetDepts = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getDepts, "getDepts", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });

export const useDeleteDept = (options) =>
  useDataMutation(deleteDept, "deleteDept", options);

export const useAddDept = (options) =>
  useDataMutation(addDept, "addDept", options);

export const useEditDept = (options) =>
  useDataMutation(editDept, "editDept", options);

export const useGetRoles = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getRoles, "getRoles", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });

export const useGetRole = (id, options = {}) =>
  useDataQuery(getRole, "getRole", [id], {
    enabled: !!id,
    ...options,
  });

export const useGetPermissions = (options = {}) =>
  useDataQuery(getPermissions, "getPermissions", {
    ...options,
  });


  export const useGetPermission = (id, options = {}) =>
    useDataQuery(getPermission, "getPermission", [id], {
      enabled: !!id,
      ...options,
    });

export const useAddRole = (options) =>
  useDataMutation(addRole, "addRole", options);

export const useAddPermission = (options) =>
  useDataMutation(addPermission, "addPermission", options);

export const useUpdateRole = (options) =>
  useDataMutation(updateRole, "updateRole", options);

export const useUpdatePermission = (options) =>
  useDataMutation(updatePermission, "updatePermission", options);

export const useDeletePermission = (options) =>
  useDataMutation(deletePermission, "deletePermission", options);

export const useDeleteRole = (options) =>
  useDataMutation(deleteRole, "deleteRole", options);

export const useDeactivateAdmin = (options) =>
  useDataMutation(deactivateAdmin, "deactivateAdmin", options);

export const useDeleteAdmin = (options) =>
  useDataMutation(deleteAdmin, "deleteAdmin", options);

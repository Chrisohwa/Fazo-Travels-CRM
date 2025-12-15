import * as API from "../url";
import { accountsInstance } from "../axiosInstance";

const postRequest = async (url, body) => {
  const res = await accountsInstance.post(url, body);
  return res.data;
};

const getRequest = async (url, params = {}) => {
  const res = await accountsInstance.get(url, { params });
  return res.data;
};

export const getDepts = (pageSize, pageNumber, status) =>
  getRequest(
    `${API.GET_ALL_DEPTS}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );

export const addDept = (body) => postRequest(API.ADD_DEPT, body);

export const editDept = async ({ query, body }) => {
  const response = await accountsInstance.put(API.EDIT_DEPT(query), body);
  return response.data;
};

export const deleteDept = async (query) => {
  const response = await accountsInstance.delete(API.DELETE_DEPT(query));
  return response.data;
};

export const getRoles = (pageSize, pageNumber) =>
  getRequest(`${API.GET_ROLES}?pageSize=${pageSize}&pageNumber=${pageNumber}`);
export const getRole = (id) => getRequest(`${API.GET_ROLE}?roleId=${id}`);
export const addRole = (body) => postRequest(API.ADD_ROLE, body);
export const addPermission = (body) => postRequest(API.ADD_PERMISSION, body);
export const updateRole = (body) => postRequest(API.EDIT_ROLE, body);
export const getPermissions = () => getRequest(API.ALL_PERMISSIONS);
export const getPermission = (id) =>
  getRequest(`${API.GET_PERMISSION}?id=${id}`);
export const updatePermission = (body) =>
  postRequest(API.EDIT_PERMISSION, body);
export const deleteRole = async (id) => {
  const response = await accountsInstance.delete(
    `${API.DELETE_ROLE}?roleId=${id}`
  );
  return response.data;
};
export const deletePermission = async (query) => {
  const response = await accountsInstance.delete(API.DELETE_PERMISSION(query));
  return response.data;
};
export const deactivateAdmin = async (query) => {
  const response = await accountsInstance.put(API.DEAC_ADMIN(query));
  return response.data;
};
export const deleteAdmin = async (query) => {
  const response = await accountsInstance.delete(API.DELETE_ADMIN(query));
  return response.data;
};

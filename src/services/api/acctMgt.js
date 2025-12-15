import * as API from "../url";
import { accountsInstance } from "../axiosInstance";

const getRequest = async (url, params = {}) => {
  const res = await accountsInstance.get(url, { params });
  return res.data;
};

const postRequest = async (url, body) => {
  const res = await accountsInstance.post(url, body);
  return res.data;
};


export const createAccount = (body) =>
  postRequest(API.CREATE_ACCOUNT, body);

export const getAccounts = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_ALL_ACCOUNTS}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );

export const getAccount = (id) => getRequest(`${API.GET_ACCOUNT}?id=${id}`);

export const updateAccount = async ({ id, body }) => {
  const response = await accountsInstance.put(API.UPDATE_ACCOUNT(id), body);
  return response.data;
};

export const deleteAccount = async (query) => {
  const response = await accountsInstance.delete(API.DELETE_ACCOUNT(query));
  return response.data;
};

export const getBanks = () => getRequest(API.GET_BANKS);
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

export const addLead = (body) => postRequest(API.ADD_LEAD, body);
export const createFlight = (body) => postRequest(API.CREATE_FLIGHT, body);
export const createVisa = (body) => postRequest(API.CREATE_VISA, body);
export const createAccomodation = (body) =>
  postRequest(API.CREATE_ACCOMODATION, body);
export const createProtocol = (body) => postRequest(API.CREATE_PROTOCOL, body);
export const createPackage = (body) => postRequest(API.CREATE_PACKAGE, body);

export const getLeads = (status, pageSize, pageNumber) =>
  getRequest(
    `${API.GET_ALL_LEADS}?status=${status}&pageSize=${pageSize}&pageNumber=${pageNumber}`
  );

export const getLead = (id) => getRequest(`${API.GET_LEAD}?id=${id}`);
export const getLeadByRelationshipOfficer = (id) =>
  getRequest(
    `${API.GET_LEAD_BY_RELATIONSHIP_OFFICER}?relationshipOfficerId=${id}`
  );
export const getClientByRelationshipOfficer = (id) =>
  getRequest(
    `${API.GET_CLIENT_BY_RELATIONSHIP_OFFICER}?relationshipOfficerId=${id}`
  );

export const getClients = (pageSize, pageNumber, status) =>
  getRequest(
    `${API.GET_ALL_CLIENTS}?pageSize=${pageSize}&pageNumber=${pageNumber}${status ? `&status=${status}` : ""}`
  );

export const getClientServices = (leadId, pageSize, pageNumber) =>
  getRequest(
    `${API.GET_CLIENT_SERVICES}?leadId=${leadId}&pageSize=${pageSize}&pageNumber=${pageNumber}`
  );

export const getFlight = (id) => getRequest(`${API.GET_FLIGHT}?id=${id}`);
export const getVisa = (id) => getRequest(`${API.GET_VISA}?id=${id}`);
export const getAccommodation = (id) =>
  getRequest(`${API.GET_ACCOMODATION}?id=${id}`);
export const getProtocol = (id) => getRequest(`${API.GET_PROTOCOL}?id=${id}`);
export const getPackage = (id) => getRequest(`${API.GET_PACKAGE}?id=${id}`);

export const deleteClient = async (query) => {
  const response = await accountsInstance.delete(API.DELETE_CLIENT(query));
  return response.data;
};

export const deleteService = async (query) => {
  const response = await accountsInstance.delete(API.DELETE_SERVICE(query));
  return response.data;
};

export const deactivateClient = async ({ query, body }) => {
  const response = await accountsInstance.put(
    API.DEACTIVATE_CLIENT(query),
    body
  );
  return response.data;
};

export const updateLead = async ({ query, body }) => {
  const response = await accountsInstance.put(API.UPDATE_LEAD(query), body);
  return response.data;
};

export const reactivateClient = async (query) => {
  const response = await accountsInstance.put(API.REACTIVATE_CLIENT(query));
  return response.data;
};

export const createStrategy = (body) => postRequest(API.CREATE_STRATEGY, body);
export const createProduct = (body) => postRequest(API.CREATE_PRODUCTS, body);
export const getAllStrategy = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_ALL_STRATEGY}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );
export const getAllProducts = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_ALL_PRODUCTS}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );
export const getStrategy = (id) => getRequest(`${API.GET_STRATEGY}?id=${id}`);
export const getProduct = (id) => getRequest(`${API.GET_PRODUCTS}?id=${id}`);

export const updateStrategy = async ({ id, body }) => {
  const response = await accountsInstance.put(
    `${API.UPDATE_STRATEGY(id)}`,
    body
  );
  return response.data;
};
export const updateProduct = async ({ id, body }) => {
  const response = await accountsInstance.put(
    `${API.UPDATE_PRODUCTS(id)}`,
    body
  );
  return response.data;
};

export const deleteStrategy = async (id) => {
  const response = await accountsInstance.delete(
    `${API.DELETE_STRATEGY}?id=${id}`
  );
  return response.data;
};
export const deleteProduct = async (id) => {
  const response = await accountsInstance.delete(
    `${API.DELETE_PRODUCTS}?id=${id}`
  );
  return response.data;
};

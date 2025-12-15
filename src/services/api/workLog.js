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

// export const addLead = (body) => postRequest(API.ADD_LEAD, body);
export const createFlight = (body) =>
  postRequest(API.CREATE_FLIGHT_OPERATION_LOG, body);
export const createVisa = (body) =>
  postRequest(API.CREATE_VISA_OPERATION_LOG, body);
export const createAccomodation = (body) =>
  postRequest(API.CREATE_ACCOMODATION_OPERATION_LOG, body);
export const createProtocol = (body) =>
  postRequest(API.CREATE_PROTOCOL_OPERATION_LOG, body);
export const createPackage = (body) =>
  postRequest(API.CREATE_PACKAGE_OPERATION_LOG, body);
export const createDigitalMarketer = (body) =>
  postRequest(API.CREATE_DIGITAL_MARKETER_ACTIVITY, body);
export const createFinance = (body) =>
  postRequest(API.CREATE_FINANCE_ACTIVITY, body);
export const createSales = (body) =>
  postRequest(API.CREATE_SALES_ACTIVITY, body);

export const getOperationsLogs = (pageSize, pageNumber, tab) =>
  getRequest(
    `${API.GET_ALL_WORKLOGS}?pageSize=${pageSize}&pageNumber=${pageNumber}${tab && `&statusName=${tab}`}`
  );
export const getDigitalMarketerLogs = (pageSize, pageNumber, tab) =>
  getRequest(
    `${API.GET_DIGITAL_MARKET_LOGS}?pageSize=${pageSize}&pageNumber=${pageNumber}${tab && `&status=${tab}`}`
  );
export const getFinanceLogs = (pageSize, pageNumber, tab) =>
  getRequest(
    `${API.GET_FINANCE_LOGS}?pageSize=${pageSize}&pageNumber=${pageNumber}${tab && `&status=${tab}`}`
  );

export const getSalesLogs = (pageSize, pageNumber, tab) =>
  getRequest(
    `${API.GET_SALES_LOGS}?pageSize=${pageSize}&pageNumber=${pageNumber}${tab && `&status=${tab}`}`
  );

export const getOperationsByRelationshipOfficer = (id) =>
  getRequest(
    `${API.GET_OPERATION_ACTIVITIES_BY_RELATIONSHIP_OFFICER}?officerId=${id}`
  );
export const getDigitalByRelationshipOfficer = (id) =>
  getRequest(
    `${API.GET_DIGITAL_ACTIVITIES_BY_RELATIONSHIP_OFFICER}?officerId=${id}`
  );
export const getFinanceByRelationshipOfficer = (id) =>
  getRequest(
    `${API.GET_FINANCE_ACTIVITIES_BY_RELATIONSHIP_OFFICER}?officerId=${id}`
  );
export const getSalesByRelationshipOfficer = (id) =>
  getRequest(
    `${API.GET_SALES_ACTIVITIES_BY_RELATIONSHIP_OFFICER}?officerId=${id}`
  );

export const getDigitalMarketerLog = (id) =>
  getRequest(API.GET_DIGITAL_MARKET_LOG(id));
export const getFinanceLog = (id) =>
  getRequest(`${API.GET_FINANCE_LOG}?id=${id}`);
export const getSalesLog = (id) => getRequest(`${API.GET_SALES_LOG}?id=${id}`);

export const getFlight = (id) => getRequest(`${API.GET_FLIGHT_LOG}?id=${id}`);
export const getVisa = (id) => getRequest(`${API.GET_VISA_LOG}?id=${id}`);
export const getAccommodation = (id) =>
  getRequest(`${API.GET_ACCOMODATION_LOG}?id=${id}`);
export const getProtocol = (id) =>
  getRequest(`${API.GET_PROTOCOL_LOG}?id=${id}`);
export const getPackage = (id) => getRequest(`${API.GET_PACKAGE_LOG}?id=${id}`);

export const deleteWorkLog = async (query) => {
  const response = await accountsInstance.delete(API.DELETE_WORKLOG(query));
  return response.data;
};

export const deleteOperations = async (query) => {
  const response = await accountsInstance.delete(
    API.DELETE_OPERATION_LOG(query)
  );
  return response.data;
};

export const deleteDigitalMarketer = async (query) => {
  const response = await accountsInstance.delete(
    API.DELETE_DIGITAL_MARKETER_LOG(query)
  );
  return response.data;
};

export const deleteFinance = async (query) => {
  const response = await accountsInstance.delete(API.DELETE_FINANCE_LOG(query));
  return response.data;
};

export const deleteSales = async (query) => {
  const response = await accountsInstance.delete(API.DELETE_SALES_LOG(query));
  return response.data;
};

export const updateWorkLogStatus = async (data) => {
  const response = await accountsInstance.put(API.UPDATE_WORKLOG_STATUS, data);
  return response.data;
};

export const updateWorkLogOfficer = async (data) => {
  const response = await accountsInstance.put(API.UPDATE_WORKLOG_OFFICER, data);
  return response.data;
};

export const updateDigitalMarketerStatus = async ({ id, status }) => {
  const response = await accountsInstance.put(
    `${API.UPDATE_DIGITAL_MARKETER_STATUS}?id=${id}`,
    { status }
  );
  return response.data;
};

export const updateDigitalMarketerOfficer = async ({ id, staffId }) => {
  const response = await accountsInstance.put(
    API.UPDATE_DIGITAL_MARKETER_OFFICER,
    {
      id,
      staffId,
    }
  );
  return response.data;
};

export const updateFinanceStatus = async ({ id, status }) => {
  const response = await accountsInstance.put(
    `${API.UPDATE_FINANCE_STATUS}?id=${id}`,
    {
      status,
    }
  );
  return response.data;
};

export const updateFinanceOfficer = async ({ id, staffId }) => {
  const response = await accountsInstance.put(API.UPDATE_FINANCE_OFFICER, {
    id,
    staffId,
  });
  return response.data;
};

export const updateSalesStatus = async ({ id, status }) => {
  const response = await accountsInstance.put(
    `${API.UPDATE_SALES_STATUS}?id=${id}`,
    { status }
  );
  return response.data;
};

export const updateSalesOfficer = async ({ id, staffId }) => {
  const response = await accountsInstance.put(API.UPDATE_SALES_OFFICER, {
    id,
    staffId,
  });
  return response.data;
};

// export const deactivateClient = async ({ query, body }) => {
//   const response = await accountsInstance.put(
//     API.DEACTIVATE_CLIENT(query),
//     body
//   );
//   return response.data;
// };

// export const updateLead = async ({ query, body }) => {
//   const response = await accountsInstance.put(API.UPDATE_LEAD(query), body);
//   return response.data;
// };

// export const reactivateClient = async (query) => {
//   const response = await accountsInstance.put(API.REACTIVATE_CLIENT(query));
//   return response.data;
// };

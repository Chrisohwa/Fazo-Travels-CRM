import * as API from "../url";
import { accountsInstance } from "../axiosInstance";

const getRequest = async (url, params = {}) => {
  const res = await accountsInstance.get(url, { params });
  return res.data;
};

export const getActiveLeads = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_ACTIVE_LEADS}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );

export const getTotalTransactionVolumePercentage = (month, year) =>
  getRequest(
    `${API.GET_TOTAL_TRANSACTION_VOLUME_PERCENTAGE}?month=${month}&year=${year}`
  );

export const getStaffDailyPerformance = (
  startDate,
  endDate,
  pageSize,
  pageNumber,
) =>
  getRequest(
    `${API.GET_STAFF_DAILYPERFORMANCE}?pageSize=${pageSize}&pageNumber=${pageNumber}&startDate=${startDate}&endDate=${endDate}`
  );
export const getStaffWeeklyPerformance = (
  startDate,
  endDate,
  pageSize,
  pageNumber,
  
) =>
  getRequest(
    `${API.GET_STAFF_WEEKLYPERFORMANCE}?pageSize=${pageSize}&pageNumber=${pageNumber}&startDate=${startDate}&endDate=${endDate}`
  );
export const getStaffMonthlyPerformance = (
  startDate,
  endDate,
  pageSize,
  pageNumber,
) =>
  getRequest(
    `${API.GET_STAFF_MONTHLYPERFORMANCE}?pageSize=${pageSize}&pageNumber=${pageNumber}&startDate=${startDate}&endDate=${endDate}`
  );
export const getWeeklyRevenue = (pageSize, pageNumber, startDate, endDate) =>
  getRequest(
    `${API.GET_WEEKLY_REVENUE}?pageSize=${pageSize}&pageNumber=${pageNumber}&startDate=${startDate}&endDate=${endDate}`
  );
export const getMonthlyRevenue = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_MONTHLY_REVENUE}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );
export const getYearlyRevenue = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_YEARLY_REVENUE}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );

export const getWeeklyClients = (pageSize, pageNumber, startDate, endDate) =>
  getRequest(
    `${API.GET_WEEKLY_CLIENTS}?pageSize=${pageSize}&pageNumber=${pageNumber}&startDate=${startDate}&endDate=${endDate}`
  );
export const getMonthlyClients = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_MONTHLY_CLIENTS}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );
export const getYearlyClients = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_YEARLY_CLIENTS}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );

export const getWeeklyWorkLogCounts = (
  pageSize,
  pageNumber,
  startDate,
  endDate
) =>
  getRequest(
    `${API.GET_WEEKLY_WORKLOG_COUNTS}?pageSize=${pageSize}&pageNumber=${pageNumber}&startDate=${startDate}&endDate=${endDate}`
  );
export const getMonthlyWorkLogCounts = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_MONTHLY_WORKLOG_COUNTS}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );
export const getYearlyTransactions = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_YEARLY_TRANSACTIONS}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );
export const getNotifications = (pageSize, pageNumber) =>
  getRequest(
    `${API.GET_NOTIFICATIONS}?pageSize=${pageSize}&pageNumber=${pageNumber}`
  );

export const getTotalWorkLogStatus = (
  pageSize,
  pageNumber,
  startDate,
  endDate
) =>
  getRequest(
    `${API.GET_TOTAL_WEEKLY_WORKLOG_STATUS}?pageSize=${pageSize}&pageNumber=${pageNumber}&startDate=${startDate}&endDate=${endDate}`
  );
export const getTotalWorkLog = (month, year) =>
  getRequest(`${API.GET_TOTAL_WORKLOG}?year=${year}&month=${month}`);
export const getTotalClients = (month, year) =>
  getRequest(`${API.GET_TOTAL_CLIENTS}?year=${year}&month=${month}`);

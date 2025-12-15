import { useQuery } from "react-query";
import {
  getActiveLeads,
  getMonthlyClients,
  getMonthlyRevenue,
  getMonthlyTransactions,
  getMonthlyWorkLogCounts,
  getNotifications,
  getStaffDailyPerformance,
  getStaffMonthlyPerformance,
  getStaffPerformance,
  getStaffWeeklyPerformance,
  getTotalClients,
  getTotalRevenue,
  getTotalTransactionVolumePercentage,
  getTotalWorkLog,
  getTotalWorkLogStatus,
  getWeeklyClients,
  getWeeklyRevenue,
  getWeeklyTransactions,
  getWeeklyWorkLogCounts,
  getYearlyClients,
  getYearlyRevenue,
  getYearlyTransactions,
} from "../api/dashboard";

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

export const useGetActiveLeads = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getActiveLeads, "getActiveLeads", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });

export const useGetStaffDailyPerformance = (
  pageSize,
  pageNumber,
  startDate,
  endDate,
  options = {}
) =>
  useDataQuery(
    getStaffDailyPerformance,
    "getStaffDailyPerformance",
    [pageSize, pageNumber, startDate, endDate],
    {
      enabled: !!pageSize && !!pageNumber,
      ...options,
    }
  );
export const useGetStaffMonthlyPerformance = (
  pageSize,
  pageNumber,
  startDate,
  endDate,
  options = {}
) =>
  useDataQuery(
    getStaffMonthlyPerformance,
    "getStaffMonthlyPerformance",
    [pageSize, pageNumber, startDate, endDate],
    {
      enabled: !!pageSize && !!pageNumber,
      ...options,
    }
  );
export const useGetStaffWeeklyPerformance = (
  pageSize,
  pageNumber,
  startDate,
  endDate,
  options = {}
) =>
  useDataQuery(
    getStaffWeeklyPerformance,
    "getStaffWeeklyPerformance",
    [pageSize, pageNumber, startDate, endDate, ],
    {
      enabled: !!pageSize && !!pageNumber,
      ...options,
    }
  );

export const useGetWeeklyRevenue = (pageSize, pageNumber,startDate, endDate, options = {}) =>
  useDataQuery(getWeeklyRevenue, "getWeeklyRevenue", [pageSize, pageNumber, startDate, endDate], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });

export const useGetMonthlyRevenue = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getMonthlyRevenue, "getMonthlyRevenue", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });
export const useGetYearlyRevenue = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getYearlyRevenue, "getYearlyRevenue", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });


export const useGetWeeklyClients = (pageSize, pageNumber,startDate,endDate, options = {}) =>
  useDataQuery(getWeeklyClients, "getWeeklyClients", [pageSize, pageNumber,startDate, endDate], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });

export const useGetMonthlyClients = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getMonthlyClients, "getMonthlyClients", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });
export const useGetYearlyClients = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getYearlyClients, "getYearlyClients", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });


export const useGetWeeklyWorkLogCounts = (
  pageSize,
  pageNumber,
  startDate,
  endDate,
  options = {}
) =>
  useDataQuery(
    getWeeklyWorkLogCounts,
    "getWeeklyWorkLogCounts",
    [pageSize, pageNumber, startDate, endDate],
    {
      enabled: !!pageSize && !!pageNumber,
      ...options,
    }
  );

export const useGetMonthlyWorkLogCounts = (pageSize, pageNumber, options = {}) =>
  useDataQuery(
    getMonthlyWorkLogCounts,
    "MonthlyWorkLogCounts",
    [pageSize, pageNumber],
    {
      enabled: !!pageSize && !!pageNumber,
      ...options,
    }
  );
export const useGetYearlyTransactions = (pageSize, pageNumber, options = {}) =>
  useDataQuery(
    getYearlyTransactions,
    "getYearlyTransactions",
    [pageSize, pageNumber],
    {
      enabled: !!pageSize && !!pageNumber,
      ...options,
    }
  );

export const useGetNotifications = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getNotifications, "getNotifications", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });

export const useGetTotalTransactionVolumePercentage = (month, year, options = {}) =>
  useDataQuery(getTotalTransactionVolumePercentage, "getTotalRevenue", [month, year], {
    enabled: !!month && !!year,
    ...options,
  });

export const useGetTotalWorkLogStatus = (
  pageSize,
  pageNumber,
  startDate,
  endDate,
  options = {}
) =>
  useDataQuery(
    getTotalWorkLogStatus,
    "getTotalWorkLogStatus",
    [pageSize, pageNumber, startDate, endDate],
    {
      enabled: !!pageSize && !!pageNumber,
      ...options,
    }
  );

export const useGetTotalWorkLog = (month, year, options = {}) =>
  useDataQuery(getTotalWorkLog, "getTotalWorkLog", [month, year], {
    enabled: !!month && !!year,
    ...options,
  });

export const useGetTotalClients = (month, year, options = {}) =>
  useDataQuery(getTotalClients, "getTotalClients", [month, year], {
    enabled: !!month && !!year,
    ...options,
  });

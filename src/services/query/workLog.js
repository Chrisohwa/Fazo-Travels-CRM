import { useMutation, useQuery } from "react-query";
import {
  getOperationsLogs,
  getFlight,
  getAccommodation,
  getPackage,
  getProtocol,
  getVisa,
  getDigitalMarketerLogs,
  getDigitalMarketerLog,
  getFinanceLogs,
  getFinanceLog,
  getSalesLogs,
  getSalesLog,
  createFlight,
  createAccomodation,
  createProtocol,
  createVisa,
  createPackage,
  createDigitalMarketer,
  createFinance,
  createSales,
  deleteOperations,
  deleteDigitalMarketer,
  deleteFinance,
  deleteSales,
  deleteWorkLog,
  updateWorkLogStatus,
  updateDigitalMarketerStatus,
  updatefinanceStatus,
  updateSalesStatus,
  updateWorkLogOfficer,
  updateDigitalMarketerOfficer,
  updateFinanceStatus,
  updateFinanceOfficer,
  updateSalesOfficer,
  getOperationsByRelationshipOfficer,
  getDigitalByRelationshipOfficer,
  getFinanceByRelationshipOfficer,
  getSalesByRelationshipOfficer,
} from "../api/workLog";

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

export const useCreateFlight = (options) =>
  useDataMutation(createFlight, "createFlight", options);

export const useCreateAccomodation = (options) =>
  useDataMutation(createAccomodation, "createAccomodation", options);

export const useCreateVisa = (options) =>
  useDataMutation(createVisa, "createVisa", options);

export const useCreateProtocol = (options) =>
  useDataMutation(createProtocol, "createProtocol", options);

export const useCreatePackage = (options) =>
  useDataMutation(createPackage, "createPackage", options);

export const useCreateDigitalMarketer = (options) =>
  useDataMutation(createDigitalMarketer, "createPackage", options);

export const useCreateFinance = (options) =>
  useDataMutation(createFinance, "createPackage", options);

export const useCreateSales = (options) =>
  useDataMutation(createSales, "createPackage", options);

export const useGetOperationsLogs = (pageSize, pageNumber, tab, role, options = {}) =>
  useDataQuery(
    getOperationsLogs,
    "getOperationsLogs",
    [pageSize, pageNumber, tab, role],
    {
      enabled: !!pageSize && !!pageNumber && !!role,
      ...options,
    }
  );

export const useGetDigitalMarketerLogs = (
  pageSize,
  pageNumber,
  tab,
  role,
  options = {}
) =>
  useDataQuery(
    getDigitalMarketerLogs,
    "getDigitalMarketerLogs",
    [pageSize, pageNumber, tab, role],
    {
      enabled: !!pageSize && !!pageNumber && !!role,
      ...options,
    }
  );
export const useGetFinanceLogs = (pageSize, pageNumber, tab, role, options = {}) =>
  useDataQuery(getFinanceLogs, "getFinanceLogs", [pageSize, pageNumber, tab, role], {
    enabled: !!pageSize && !!pageNumber && !!role,
    ...options,
  });
export const useGetSalesLogs = (pageSize, pageNumber, tab, role, options = {}) =>
  useDataQuery(getSalesLogs, "getSalesLogs", [pageSize, pageNumber, tab, role], {
    enabled: !!pageSize && !!pageNumber && !!role,
    ...options,
  });

export const useGetOperationsByRelationshipOfficer = (id, role, options = {}) =>
  useDataQuery(
    getOperationsByRelationshipOfficer,
    "getOperationsByRelationshipOfficer",
    [id, role],
    {
      enabled: !!id && !!role,
      ...options,
    }
  );

export const useGetDigitalByRelationshipOfficer = (id, role, options = {}) =>
  useDataQuery(
    getDigitalByRelationshipOfficer,
    "getDigitalByRelationshipOfficer",
    [id, role],
    {
      enabled: !!id && !!role,
      ...options,
    }
  );

export const useGetFinanceByRelationshipOfficer = (id, role, options = {}) =>
  useDataQuery(
    getFinanceByRelationshipOfficer,
    "getFinanceByRelationshipOfficer",
    [id, role],
    {
      enabled: !!id && !!role,
      ...options,
    }
  );

export const useGetSalesByRelationshipOfficer = (id, role, options = {}) =>
  useDataQuery(
    getSalesByRelationshipOfficer,
    "getSalesByRelationshipOfficer",
    [id, role],
    {
      enabled: !!id && !!role,
      ...options,
    }
  );


export const useGetDigitalMarketerLog = (id, options = {}) =>
  useDataQuery(getDigitalMarketerLog, "getDigitalMarketerLog", [id], {
    enabled: !!id,
    ...options,
  });

export const useGetFinanceLog = (id, options = {}) =>
  useDataQuery(getFinanceLog, "getFinanceLog", [id], {
    enabled: !!id,
    ...options,
  });

export const useGetSalesLog = (id, options = {}) =>
  useDataQuery(getSalesLog, "getSalesLog", [id], {
    enabled: !!id,
    ...options,
  });

export const useGetFlightLog = (id, isTrue, options = {}) =>
  useDataQuery(getFlight, "getFlight", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useGetVisaLog = (id, isTrue, options = {}) =>
  useDataQuery(getVisa, "getVisa", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useGetAccommodationLog = (id, isTrue, options = {}) =>
  useDataQuery(getAccommodation, "getAccommodation", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useGetProtocolLog = (id, isTrue, options = {}) =>
  useDataQuery(getProtocol, "getProtocol", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useGetPackageLog = (id, isTrue, options = {}) =>
  useDataQuery(getPackage, "getPackage", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useDeleteWorkLog = (options) =>
  useDataMutation(deleteWorkLog, "deleteWorkLog", options);

export const useDeleteOperations = (options) =>
  useDataMutation(deleteOperations, "deleteOperations", options);

export const useDeleteDigitalMarketer = (options) =>
  useDataMutation(deleteDigitalMarketer, "deleteDigitalMarketer", options);

export const useDeleteFinance = (options) =>
  useDataMutation(deleteFinance, "deleteFinance", options);

export const useDeleteSales = (options) =>
  useDataMutation(deleteSales, "deleteSales", options);

export const useUpdateWorkLogStatus = (options) =>
  useDataMutation(updateWorkLogStatus, "updateWorkLogStatus", options);

export const useUpdateWorkLogOfficer = (options) =>
  useDataMutation(updateWorkLogOfficer, "updateWorkLogOfficer", options);

export const useUpdateDigitalMarketerStatus = (options) =>
  useDataMutation(
    updateDigitalMarketerStatus,
    "updateDigitalMarketerStatus",
    options
  );

export const useUpdateDigitalMarketerOfficer = (options) =>
  useDataMutation(
    updateDigitalMarketerOfficer,
    "updateDigitalMarketerOfficer",
    options
  );

export const useUpdateFinanceStatus = (options) =>
  useDataMutation(updateFinanceStatus, "updateFinanceStatus", options);

export const useUpdateFinanceOfficer = (options) =>
  useDataMutation(updateFinanceOfficer, "updateFinanceOfficer", options);

export const useUpdateSalesStatus = (options) =>
  useDataMutation(updateSalesStatus, "updateSalesStatus", options);

export const useUpdateSalesOfficer = (options) =>
  useDataMutation(updateSalesOfficer, "updateFinanceOfficer", options);

// export const useDeactivateClient = (options) =>
//   useDataMutation(deactivateClient, "deactivateClient", options);

// export const useReactivateClient = (options) =>
//   useDataMutation(reactivateClient, "reactivateClient", options);

import { useMutation, useQuery } from "react-query";
import {
  addLead,
  createAccomodation,
  createFlight,
  createPackage,
  createProduct,
  createProtocol,
  createStrategy,
  createVisa,
  deactivateClient,
  deleteClient,
  deleteProduct,
  deleteService,
  deleteStrategy,
  getAccommodation,
  getAllProducts,
  getAllStrategy,
  getClientByRelationshipOfficer,
  getClients,
  getClientServices,
  getFlight,
  getLead,
  getLeadByRelationshipOfficer,
  getLeads,
  getPackage,
  getProduct,
  getProtocol,
  getStrategy,
  getVisa,
  reactivateClient,
  updateLead,
  updateProduct,
  updateStrategy,
} from "../api/client";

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

export const useAddLead = (options) =>
  useDataMutation(addLead, "addLead", options);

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

export const useUpdateLead = (options) =>
  useDataMutation(updateLead, "updateLead", options);

export const useGetLeads = (status, pageSize, pageNumber, role, options = {}) =>
  useDataQuery(getLeads, "getLeads", [status, pageSize, pageNumber, role], {
    enabled: !!pageSize && !!pageNumber && !!role,
    ...options,
  });

export const useGetLead = (id, options = {}) =>
  useDataQuery(getLead, "getLead", [id], {
    enabled: !!id,
    ...options,
  });

export const useGetLeadByRelationshipOfficer = (id, role, options = {}) =>
  useDataQuery(
    getLeadByRelationshipOfficer,
    "getLeadByRelationshipOfficer",
    [id, role],
    {
      enabled: !!id && !!role,
      ...options,
    }
  );

export const useGetClientByRelationshipOfficer = (id, role, options = {}) =>
  useDataQuery(
    getClientByRelationshipOfficer,
    "getClientByRelationshipOfficer",
    [id, role],
    {
      enabled: !!id && !!role,
      ...options,
    }
  );

export const useGetFlight = (id, isTrue, options = {}) =>
  useDataQuery(getFlight, "getFlight", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useGetVisa = (id, isTrue, options = {}) =>
  useDataQuery(getVisa, "getVisa", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useGetAccommodation = (id, isTrue, options = {}) =>
  useDataQuery(getAccommodation, "getAccommodation", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useGetProtocol = (id, isTrue, options = {}) =>
  useDataQuery(getProtocol, "getProtocol", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useGetPackage = (id, isTrue, options = {}) =>
  useDataQuery(getPackage, "getPackage", [id], {
    enabled: !!id && !!isTrue,
    ...options,
  });

export const useGetClients = (pageSize, pageNumber, status, role, options = {}) =>
  useDataQuery(getClients, "getClients", [pageSize, pageNumber, status, role], {
    enabled: !!pageSize && !!pageNumber && !!role,
    ...options,
  });

export const useGetClientServices = (
  leadId,
  pageSize,
  pageNumber,
  options = {}
) =>
  useDataQuery(
    getClientServices,
    "getClientServices",
    [leadId, pageSize, pageNumber],
    {
      enabled: !!leadId && !!pageSize && !!pageNumber,
      ...options,
    }
  );

export const useDeleteClient = (options) =>
  useDataMutation(deleteClient, "deleteClient", options);

export const useDeleteService = (options) =>
  useDataMutation(deleteService, "deleteService", options);

export const useDeactivateClient = (options) =>
  useDataMutation(deactivateClient, "deactivateClient", options);

export const useReactivateClient = (options) =>
  useDataMutation(reactivateClient, "reactivateClient", options);

export const useCreateStrategy = (options) =>
  useDataMutation(createStrategy, "createStrategy", options);
export const useCreateProduct = (options) =>
  useDataMutation(createProduct, "createProduct", options);
export const useGetAllStrategy = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getAllStrategy, "getAllStrategy", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });
export const useGetAllProduct = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getAllProducts, "getAllProducts", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });

export const useGetStrategy = (id, options = {}) =>
  useDataQuery(getStrategy, "getStrategy", [id], {
    enabled: !!id,
    ...options,
  });
export const useGetProduct = (id, options = {}) =>
  useDataQuery(getProduct, "getProduct", [id], {
    enabled: !!id,
    ...options,
  });

export const useUpdateStrategy = (options) =>
  useDataMutation(updateStrategy, "updateStrategy", options);
export const useUpdateProduct = (options) =>
  useDataMutation(updateProduct, "updateProduct", options);

export const useDeleteStrategy = (options) =>
  useDataMutation(deleteStrategy, "deleteStrategy", options);
export const useDeleteProduct = (options) =>
  useDataMutation(deleteProduct, "deleteProduct", options);

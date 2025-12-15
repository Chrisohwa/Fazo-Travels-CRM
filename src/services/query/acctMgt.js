import { useMutation, useQuery } from "react-query";
import { createAccount, deleteAccount, getAccount, getAccounts, getAllBanks, getBanks, updateAccount } from "../api/acctMgt";
import { getUser } from "../api/account";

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

export const useCreateAccount = (options) =>
  useDataMutation(createAccount, "createAccount", options);

export const useGetUser = (userId, options = {}) =>
  useDataQuery(getUser, "getUser", userId, {
    enabled: !!userId,
    ...options,
  });

export const useGetAccounts = (pageSize, pageNumber, options = {}) =>
  useDataQuery(getAccounts, "getAccounts", [pageSize, pageNumber], {
    enabled: !!pageSize && !!pageNumber,
    ...options,
  });

export const useGetAccount = (id, options = {}) =>
  useDataQuery(getAccount, "getAccount", [id], {
    enabled: !!id,
    ...options,
  });

export const useUpdateAccount = (options) =>
  useDataMutation(updateAccount, "updateAccount", options);

export const useDeleteAccount = (options) =>
  useDataMutation(deleteAccount, "deleteAccount", options);

export const useGetBanks = (options = {}) =>
  useDataQuery(getBanks, "getBanks", {
    ...options,
  });
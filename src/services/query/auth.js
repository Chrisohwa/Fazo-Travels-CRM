import { useMutation } from "react-query";
import { login, sendOtp, resetPassword } from "../api/auth";

const useAuthMutation = (mutationFn, mutationKey, options = {}) => {
  const { mutate, isLoading } = useMutation(mutationFn, {
    mutationKey,
    ...options,
  });
  return { mutate, isLoading };
};

export const useLogin = (options) => useAuthMutation(login, "login", options);
export const useSendOtp = (options) =>
  useAuthMutation(sendOtp, "sendOtp", options);
export const useResetPassword = (options) =>
  useAuthMutation(resetPassword, "resetPassword", options);

import axios from "axios";
import * as API from "../url";

const postRequest = async (url, body) => {
  const res = await axios.post(url, body);
  return res.data;
};

export const sendOtp = (body) => postRequest(API.SEND_OTP, body);
export const login = (body) => postRequest(API.LOGIN, body);
export const resetPassword = (body) => postRequest(API.RESET_PASSWORD, body);

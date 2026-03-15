import axios from "axios";
import { API_URL, API_KEY } from "../constants/config";

export const sendOTP = async (phone: string) => {

  const res = await axios.post(
    `${API_URL}/send-otp`,
    { phone },
    {
      headers: {
        "x-api-key": API_KEY
      }
    }
  );

  return res.data;

};

export const verifyOTP = async (phone: string, otp: string) => {

  const res = await axios.post(
    `${API_URL}/verify-otp`,
    { phone, otp }
  );

  return res.data;

};
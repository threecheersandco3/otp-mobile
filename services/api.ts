import axios from "axios";
import { API_URL, CLIENT_API_KEY } from "../constants/config";

const getApiErrorMessage = (error: unknown) => {
  if (!axios.isAxiosError(error)) {
    return "Unexpected error. Please try again.";
  }

  const status = error.response?.status;
  const data = error.response?.data as { message?: string; error?: string } | undefined;
  const firstValidationError = (error.response?.data as { detail?: Array<{ msg?: string }> } | undefined)?.detail?.[0]?.msg;

  return (
    firstValidationError ||
    data?.message ||
    data?.error ||
    (status ? `Request failed with status ${status}.` : "Network error. Check API URL and server connectivity.")
  );
};

export const sendOTP = async (phone: string) => {
  try {
    const res = await axios.post(
      `${API_URL}/api/v1/auth/send-otp`,
      { phone },
      {
        headers: {
          "x-api-key": CLIENT_API_KEY,
        },
      }
    );
    return res.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const verifyOTP = async (phone: string, otp: string) => {
  try {
    const res = await axios.post(`${API_URL}/api/v1/auth/verify-otp`, { phone, otp });
    return res.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

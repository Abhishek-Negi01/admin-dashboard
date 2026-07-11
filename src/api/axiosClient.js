import axios from "axios";
import { API_BASE_URL, STORAGE_KEYS } from "@/utils/constants.js";

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the auth token to every outgoing request automatically, so
// individual service functions never have to think about auth headers.
axiosClient.interceptors.request.use((config) => {
  const raw = localStorage.getItem(STORAGE_KEYS.AUTH);
  if (raw) {
    try {
      const { token } = JSON.parse(raw);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // malformed storage value - ignore, request goes out unauthenticated
    }
  }
  return config;
});

// Normalize errors into a consistent shape { message, status } so every
// component/hook that catches an API error can rely on the same fields
// instead of digging into error.response.data every time.
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status ?? 0;
    const message =
      error.response?.data?.message ||
      (status === 0
        ? "Network error - please check your connection."
        : "Something went wrong. Please try again.");

    return Promise.reject({ status, message, original: error });
  },
);

export default axiosClient;

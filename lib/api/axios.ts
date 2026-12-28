// src/lib/axios.ts
import axios from "axios";
import { getAuthToken } from "@/lib/cookie"; // adjust path if needed
import { normalizeApiBaseUrl } from "@/lib/url";

const axiosInstance = axios.create({
  baseURL: normalizeApiBaseUrl(),
  adapter: "fetch",
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    try {
      // getAuthToken must be a client-safe function that returns the token string
      const token = await getAuthToken();
      if (token) {
        config.headers = config.headers ?? {};
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    } catch (err) {
      // don't block the request if token retrieval fails
      console.warn("axios interceptor: failed to read auth token", err);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;

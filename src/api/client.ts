import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL as string | undefined;

export const hasRemoteApi = Boolean(baseURL);

export const apiClient = axios.create({
  baseURL: baseURL ?? "/api",
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);

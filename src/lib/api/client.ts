import axios from "axios";
import { useAuthStore } from "../store/authStore";
import { API_URL } from "../utils/constants";

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token && config.url !== "/users/login" && config.url !== "/users/register") {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auto-redirect on 401
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const { token, logout } = useAuthStore.getState();
    if (
      error.response?.status === 401 &&
      token &&
      error.config?.headers?.Authorization === `Bearer ${token}` &&
      typeof window !== "undefined"
    ) {
      logout();
      window.location.replace("/login");
    }
    return Promise.reject(error);
  }
);

export default apiClient;

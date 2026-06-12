import apiClient from "./apiClient";
import { API_ENDPOINTS } from "@/config/api";

export const authService = {
  register: async (payload) => {
    return await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, payload);
  },

  login: async (payload) => {
    return await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, payload);
  },

  logout: async () => {
    return await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  getMe: async () => {
    return await apiClient.get(API_ENDPOINTS.AUTH.ME);
  },
  
  refresh: async (refreshToken) => {
    return await apiClient.post(API_ENDPOINTS.AUTH.REFRESH, { refreshToken });
  }
};

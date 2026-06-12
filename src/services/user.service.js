import apiClient from "./apiClient";
import { API_ENDPOINTS } from "@/config/api";

export const userService = {
  getMe: async () => {
    return await apiClient.get(API_ENDPOINTS.USERS.ME);
  },
  
  getUserVerifications: async () => {
    return await apiClient.get(API_ENDPOINTS.USERS.VERIFICATIONS);
  },
  
  getUserDocuments: async () => {
    return await apiClient.get(API_ENDPOINTS.USERS.DOCUMENTS);
  }
};

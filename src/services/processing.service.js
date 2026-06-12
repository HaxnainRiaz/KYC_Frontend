import apiClient from "./apiClient";
import { API_ENDPOINTS } from "@/config/api";

export const processingService = {
  getProcessingStatus: async (verificationId) => {
    return await apiClient.get(API_ENDPOINTS.PROCESSING.STATUS(verificationId));
  },

  retryProcessing: async (verificationId) => {
    return await apiClient.post(API_ENDPOINTS.PROCESSING.RETRY(verificationId));
  }
};

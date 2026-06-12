import apiClient from "./apiClient";
import { API_ENDPOINTS } from "@/config/api";

export const verificationService = {
  startVerification: async () => {
    return await apiClient.post(API_ENDPOINTS.VERIFICATIONS.START, { consent: true });
  },

  getVerification: async (verificationId) => {
    return await apiClient.get(API_ENDPOINTS.VERIFICATIONS.GET_ONE(verificationId));
  },

  updateVerificationStep: async (verificationId, currentStep) => {
    return await apiClient.patch(API_ENDPOINTS.VERIFICATIONS.UPDATE_STEP(verificationId), { currentStep });
  },

  updateOcrData: async (verificationId, ocrFields) => {
    return await apiClient.patch(API_ENDPOINTS.VERIFICATIONS.UPDATE_OCR(verificationId), ocrFields);
  },

  processVerification: async (verificationId) => {
    return await apiClient.post(API_ENDPOINTS.VERIFICATIONS.PROCESS(verificationId));
  },

  getVerificationResult: async (verificationId) => {
    return await apiClient.get(API_ENDPOINTS.VERIFICATIONS.RESULT(verificationId));
  },

  getVerificationHistory: async () => {
    return await apiClient.get(API_ENDPOINTS.VERIFICATIONS.HISTORY);
  }
};

import apiClient from "./apiClient";
import { API_ENDPOINTS } from "@/config/api";

export const selfieService = {
  uploadSelfieVideo: async ({ file, verificationId, challengeSequence }) => {
    const formData = new FormData();
    formData.append("file", file);
    if (verificationId) formData.append("verificationId", verificationId);
    if (challengeSequence) formData.append("challengeSequence", challengeSequence);

    return await apiClient.post(API_ENDPOINTS.SELFIES.UPLOAD_VIDEO, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  getSelfie: async (selfieId) => {
    return await apiClient.get(API_ENDPOINTS.SELFIES.GET_ONE(selfieId));
  },

  analyzeSelfie: async (selfieId) => {
    return await apiClient.post(API_ENDPOINTS.SELFIES.ANALYZE(selfieId));
  },

  getSelfieStatus: async (selfieId) => {
    return await apiClient.get(API_ENDPOINTS.SELFIES.STATUS(selfieId));
  }
};

import apiClient from "./apiClient";
import { API_ENDPOINTS } from "@/config/api";

export const documentService = {
  uploadDocument: async ({ file, verificationId, documentType }) => {
    const formData = new FormData();
    formData.append("file", file);
    if (verificationId) formData.append("verificationId", verificationId);
    if (documentType) formData.append("documentType", documentType);

    return await apiClient.post(API_ENDPOINTS.DOCUMENTS.UPLOAD, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  getDocument: async (documentId) => {
    return await apiClient.get(API_ENDPOINTS.DOCUMENTS.GET_ONE(documentId));
  },

  analyzeDocument: async (documentId) => {
    return await apiClient.post(API_ENDPOINTS.DOCUMENTS.ANALYZE(documentId));
  },

  getDocumentStatus: async (documentId) => {
    return await apiClient.get(API_ENDPOINTS.DOCUMENTS.STATUS(documentId));
  }
};

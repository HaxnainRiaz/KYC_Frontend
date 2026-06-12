import apiClient from "./apiClient";
import { API_ENDPOINTS } from "@/config/api";

export const adminService = {
  getAdminDashboard: async () => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.DASHBOARD);
  },

  getCases: async (params) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.CASES, { params });
  },

  getCaseDetail: async (caseId) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.CASE_DETAIL(caseId));
  },

  approveCase: async (caseId, payload) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.APPROVE(caseId), payload);
  },

  rejectCase: async (caseId, payload) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.REJECT(caseId), payload);
  },

  requestReupload: async (caseId, payload) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.REQUEST_REUPLOAD(caseId), payload);
  },

  escalateCase: async (caseId, payload) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.ESCALATE(caseId), payload);
  },

  addCaseNote: async (caseId, note) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.NOTES(caseId), { note });
  },

  getAuditLogs: async (params) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.AUDIT_LOGS, { params });
  },

  getModelMonitoring: async () => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.MODEL_MONITORING);
  }
};

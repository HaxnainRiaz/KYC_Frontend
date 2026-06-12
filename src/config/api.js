export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
export const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_BASE_URL || "http://localhost:8000";
export const UPLOADS_URL = process.env.NEXT_PUBLIC_UPLOADS_URL || "http://localhost:8000/uploads";

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
  },
  USERS: {
    ME: "/users/me",
    VERIFICATIONS: "/users/me/verifications",
    DOCUMENTS: "/users/me/documents",
  },
  VERIFICATIONS: {
    START: "/verifications/start",
    GET_ONE: (id) => `/verifications/${id}`,
    UPDATE_STEP: (id) => `/verifications/${id}/step`,
    UPDATE_OCR: (id) => `/verifications/${id}/ocr`,
    PROCESS: (id) => `/verifications/${id}/process`,
    RESULT: (id) => `/verifications/${id}/result`,
    HISTORY: "/verifications",
  },
  DOCUMENTS: {
    UPLOAD: "/documents/upload",
    GET_ONE: (id) => `/documents/${id}`,
    ANALYZE: (id) => `/documents/${id}/analyze`,
    STATUS: (id) => `/documents/${id}/status`,
    PREVIEW_URL: (id) => `/documents/${id}/preview-url`,
  },
  SELFIES: {
    UPLOAD_VIDEO: "/selfies/upload-video",
    GET_ONE: (id) => `/selfies/${id}`,
    ANALYZE: (id) => `/selfies/${id}/analyze`,
    STATUS: (id) => `/selfies/${id}/status`,
    PREVIEW_URL: (id) => `/selfies/${id}/preview-url`,
  },
  PROCESSING: {
    STATUS: (id) => `/processing/${id}/status`,
    RETRY: (id) => `/processing/${id}/retry`,
  },
  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    CASES: "/admin/cases",
    CASE_DETAIL: (id) => `/admin/cases/${id}`,
    APPROVE: (id) => `/admin/cases/${id}/approve`,
    REJECT: (id) => `/admin/cases/${id}/reject`,
    REQUEST_REUPLOAD: (id) => `/admin/cases/${id}/request-reupload`,
    ESCALATE: (id) => `/admin/cases/${id}/escalate`,
    NOTES: (id) => `/admin/cases/${id}/notes`,
    AUDIT_LOGS: "/admin/audit-logs",
    MODEL_MONITORING: "/admin/model-monitoring",
  },
};

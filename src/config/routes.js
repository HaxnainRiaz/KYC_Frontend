export const PUBLIC_ROUTES = [
  "/",
  "/features",
  "/security",
  "/pricing",
  "/docs",
  "/contact",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password"
];

export const USER_PROTECTED_ROUTES = [
  "/dashboard",
  "/verification/start",
  "/verification/consent",
  "/verification/device-check",
  "/verification/document-upload",
  "/verification/document-review",
  "/verification/selfie-instructions",
  "/verification/selfie-capture",
  "/verification/processing",
  "/verification/result",
  "/verifications",
  "/documents",
  "/profile",
  "/settings",
  "/support"
];

export const ADMIN_PROTECTED_ROUTES = [
  "/admin",
  "/admin/cases",
  "/admin/users",
  "/admin/documents",
  "/admin/analytics",
  "/admin/audit-logs",
  "/admin/model-monitoring",
  "/admin/settings"
];

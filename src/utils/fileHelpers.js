import { BACKEND_BASE_URL } from "@/config/api";

export const resolveFileUrl = (url) => {
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("blob:") || url.startsWith("data:")) {
    return url;
  }
  
  // If it's a relative path, prefix it with backend base url
  if (url.startsWith("/")) {
    return `${BACKEND_BASE_URL}${url}`;
  }
  
  return `${BACKEND_BASE_URL}/${url}`;
};

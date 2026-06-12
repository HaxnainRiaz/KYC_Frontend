import { useState } from "react";
import { useVerificationStore } from "@/stores/verification.store";
import { documentService } from "@/services/document.service";
import { handleApiError } from "@/utils/apiErrorHandler";

export const useDocumentUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  
  const { verificationId, setDocument } = useVerificationStore();

  const uploadDocument = async (file, documentType) => {
    if (!verificationId) {
      setError("No active verification session");
      return { success: false, error: "No active verification session" };
    }

    setIsUploading(true);
    setError(null);
    try {
      const response = await documentService.uploadDocument({ 
        file, 
        verificationId, 
        documentType 
      });
      
      if (response.success && response.data) {
        if (response.data.document) {
          setDocument(response.data);
        }
        return { success: true, data: response.data };
      }
      throw new Error("Invalid response format");
    } catch (err) {
      const msg = handleApiError(err);
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setIsUploading(false);
    }
  };

  const analyzeDocument = async (documentId) => {
    setIsUploading(true);
    setError(null);
    try {
      const response = await documentService.analyzeDocument(documentId);
      if (response.success && response.data) {
        if (response.data.document) {
          setDocument(response.data);
        }
        return { success: true, data: response.data };
      }
      throw new Error("Invalid response format");
    } catch (err) {
      const msg = handleApiError(err);
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setIsUploading(false);
    }
  };

  return {
    isUploading,
    error,
    uploadDocument,
    analyzeDocument
  };
};

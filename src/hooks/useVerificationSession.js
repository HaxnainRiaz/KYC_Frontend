import { useState } from "react";
import { useVerificationStore } from "@/stores/verification.store";
import { verificationService } from "@/services/verification.service";
import { handleApiError } from "@/utils/apiErrorHandler";

export const useVerificationSession = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const { 
    verificationId, 
    currentStep, 
    setVerificationSession, 
    clearVerification 
  } = useVerificationStore();

  const startSession = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await verificationService.startVerification();
      if (response.success && response.data) {
        setVerificationSession(response.data);
        return { success: true, data: response.data };
      }
      throw new Error("Invalid response format");
    } catch (err) {
      const msg = handleApiError(err);
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setIsLoading(false);
    }
  };

  const loadSession = async (id) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await verificationService.getVerification(id);
      if (response.success && response.data) {
        setVerificationSession(response.data);
        return { success: true, data: response.data };
      }
      throw new Error("Invalid response format");
    } catch (err) {
      const msg = handleApiError(err);
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setIsLoading(false);
    }
  };

  const updateStep = async (stepName) => {
    if (!verificationId) return { success: false, error: "No active session" };
    
    setIsLoading(true);
    setError(null);
    try {
      const response = await verificationService.updateVerificationStep(verificationId, stepName);
      if (response.success && response.data) {
        setVerificationSession(response.data);
        return { success: true, data: response.data };
      }
      throw new Error("Invalid response format");
    } catch (err) {
      const msg = handleApiError(err);
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    verificationId,
    currentStep,
    isLoading,
    error,
    startSession,
    loadSession,
    updateStep,
    clearSession: clearVerification
  };
};

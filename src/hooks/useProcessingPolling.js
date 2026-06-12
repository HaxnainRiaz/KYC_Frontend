import { useState, useEffect } from "react";
import { useVerificationStore } from "@/stores/verification.store";
import { processingService } from "@/services/processing.service";
import { handleApiError } from "@/utils/apiErrorHandler";

export const useProcessingPolling = (intervalMs = 2500) => {
  const [isPolling, setIsPolling] = useState(true);
  const [error, setError] = useState(null);
  const [terminalStatus, setTerminalStatus] = useState(null);
  
  const { verificationId, setProcessingSteps, setResult } = useVerificationStore();

  useEffect(() => {
    if (!verificationId || !isPolling) return;

    let timeoutId;

    const poll = async () => {
      try {
        const response = await processingService.getProcessingStatus(verificationId);
        if (response.success && response.data) {
          const { steps, overall_status, result } = response.data;
          
          if (steps) {
            setProcessingSteps(steps.map((step) => ({
              ...step,
              step: step.step || step.stepKey,
              label: step.label || step.stepLabel || step.stepKey || "Processing step"
            })));
          }
          
          // Terminal states based on requirements
          if (["verified", "rejected", "manual_review", "failed", "completed"].includes(overall_status)) {
            setIsPolling(false);
            setTerminalStatus(overall_status);
            if (result) {
              setResult(result);
            } else if (overall_status === "failed") {
              const failedStep = steps?.find((step) => step.status === "failed");
              setError(failedStep?.message || "Verification processing failed. Review the failed step and retry.");
            } else {
              setError("Processing ended before a verification result was created. Retry the pipeline.");
            }
          } else {
            timeoutId = setTimeout(poll, intervalMs);
          }
        } else {
          timeoutId = setTimeout(poll, intervalMs);
        }
      } catch (err) {
        // If it's a transient network error, we might want to keep polling, 
        // but for now we stop and show error.
        setError(handleApiError(err));
        setIsPolling(false);
      }
    };

    poll();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [verificationId, isPolling, intervalMs, setProcessingSteps, setResult]);

  const retryProcessing = async () => {
    if (!verificationId) return;
    setIsPolling(false);
    setError(null);
    setTerminalStatus(null);
    try {
      await processingService.retryProcessing(verificationId);
      setIsPolling(true);
    } catch (err) {
      setError(handleApiError(err));
    }
  };

  return {
    isPolling,
    error,
    terminalStatus,
    retryProcessing
  };
};

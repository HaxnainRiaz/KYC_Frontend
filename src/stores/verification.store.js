import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const normalizeDocument = (document, ocr = null) => {
  if (!document) return null;

  return {
    ...document,
    id: document._id || document.id,
    previewUrl: document.previewUrl || document.originalFile?.publicUrl || "",
    croppedDocumentUrl: document.croppedDocumentUrl || document.croppedDocument?.publicUrl || "",
    extractedFaceUrl: document.extractedFaceUrl || document.extractedFace?.publicUrl || "",
    ocrData: ocr || document.ocrData || null
  };
};

const normalizeSelfie = (selfie) => {
  if (!selfie) return null;

  return {
    ...selfie,
    id: selfie._id || selfie.id,
    videoUrl: selfie.videoUrl || selfie.video?.publicUrl || "",
    bestFrameUrl: selfie.bestFrameUrl || selfie.bestFrame?.publicUrl || "",
    faceUrl: selfie.faceUrl || selfie.faceCrop?.publicUrl || ""
  };
};

const normalizeResult = (result, extras = {}) => {
  if (!result) return null;

  return {
    ...result,
    id: result._id || result.id,
    status: result.status || result.finalStatus || "incomplete",
    finalStatus: result.finalStatus || result.status || "incomplete",
    liveness: extras.liveness || result.liveness || null,
    similarity: extras.similarity || result.similarity || null,
    document: extras.document || result.document || null,
    ocr: extras.ocr || result.ocr || null
  };
};

export const useVerificationStore = create(persist((set) => ({
  _hasHydrated: false,
  verificationId: null,
  currentSession: null,
  currentStep: null,
  document: null,
  selfie: null,
  processingSteps: [],
  result: null,
  setHasHydrated: (value) => set({ _hasHydrated: value }),

  setVerificationSession: (sessionData) => {
    const session = sessionData?.session || sessionData;
    const incomingSessionId = session?._id || session?.id || null;
    const document = normalizeDocument(sessionData?.document, sessionData?.ocr);
    const selfie = normalizeSelfie(sessionData?.selfie);
    const result = normalizeResult(sessionData?.result, {
      document,
      selfie,
      ocr: sessionData?.ocr || null,
      liveness: sessionData?.liveness || null,
      similarity: sessionData?.similarity || null
    });

    set((state) => {
      const sameSession = Boolean(incomingSessionId && incomingSessionId === state.verificationId);
      const hasDocument = Object.prototype.hasOwnProperty.call(sessionData || {}, "document");
      const hasSelfie = Object.prototype.hasOwnProperty.call(sessionData || {}, "selfie");
      const hasSteps = Object.prototype.hasOwnProperty.call(sessionData || {}, "steps")
        || Object.prototype.hasOwnProperty.call(sessionData || {}, "processingSteps");
      const hasResult = Object.prototype.hasOwnProperty.call(sessionData || {}, "result");

      return {
        verificationId: incomingSessionId,
        currentSession: session || null,
        currentStep: session?.currentStep || null,
        document: hasDocument ? document : (sameSession ? state.document : null),
        selfie: hasSelfie ? selfie : (sameSession ? state.selfie : null),
        processingSteps: hasSteps
          ? (sessionData?.steps || sessionData?.processingSteps || [])
          : (sameSession ? state.processingSteps : []),
        result: hasResult ? result : (sameSession ? state.result : null)
      };
    });
  },

  setDocument: (document) => {
    const payload = document?.document || document;
    set({ document: normalizeDocument(payload, document?.ocr || null) });
  },
  
  setSelfie: (selfie) => {
    const payload = selfie?.selfie || selfie;
    set({ selfie: normalizeSelfie(payload) });
  },
  
  setProcessingSteps: (processingSteps) => set({ processingSteps }),
  
  setResult: (result) => set({ result: normalizeResult(result) }),
  
  clearVerification: () => set({
    verificationId: null,
    currentSession: null,
    currentStep: null,
    document: null,
    selfie: null,
    processingSteps: [],
    result: null
  })
}), {
  name: "verifyid-verification-session",
  storage: createJSONStorage(() => sessionStorage),
  partialize: (state) => ({
    verificationId: state.verificationId,
    currentSession: state.currentSession,
    currentStep: state.currentStep
  }),
  onRehydrateStorage: () => (state) => {
    state?.setHasHydrated(true);
  }
}));

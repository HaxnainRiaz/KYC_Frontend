"use client";
import VerificationStepper from "@/components/verification/VerificationStepper";
import { useRouter } from "next/navigation";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { useDocumentUpload } from "@/hooks/useDocumentUpload";
import { verificationService } from "@/services/verification.service";
import { resolveFileUrl } from "@/utils/fileHelpers";
import { useVerificationStore } from "@/stores/verification.store";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, RefreshCw, Cpu, Check, FileText, User, AlertTriangle, X } from "lucide-react";
import { toast } from "sonner";

export default function DocumentReviewPage() {
  const router = useRouter();
  const { verificationId, updateStep } = useVerificationSession();
  const documentInfo = useVerificationStore((state) => state.document);
  const hasHydrated = useVerificationStore((state) => state._hasHydrated);
  const setVerificationSession = useVerificationStore((state) => state.setVerificationSession);
  const { analyzeDocument } = useDocumentUpload();

  const [analyzing, setAnalyzing] = useState(true);
  const [ocrData, setOcrData] = useState(null);
  const [analysisError, setAnalysisError] = useState(null);
  const analysisStartedRef = useRef(false);
  const bootstrapStartedRef = useRef(false);

  useEffect(() => {
    if (!hasHydrated || !verificationId || documentInfo || bootstrapStartedRef.current) return;
    bootstrapStartedRef.current = true;
    verificationService.getVerification(verificationId)
      .then((detail) => {
        if (detail.success && detail.data) {
          setVerificationSession(detail.data);
          setOcrData(detail.data.ocr || null);
        }
      })
      .catch(() => router.replace("/verification/document-upload"));
  }, [hasHydrated, verificationId, documentInfo, router, setVerificationSession]);

  useEffect(() => {
    if (!hasHydrated) return;
    const documentId = documentInfo?._id || documentInfo?.id;
    if (!verificationId) {
      router.replace("/dashboard");
      return;
    }
    if (!documentId) return;

    const runAnalysis = async () => {
      if (analysisStartedRef.current) return;
      analysisStartedRef.current = true;

      const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

      try {
        setAnalysisError(null);
        if (!["processing", "completed"].includes(documentInfo.analysisStatus)) {
          await analyzeDocument(documentId);
        }

        for (let attempt = 0; attempt < 90; attempt += 1) {
          const detail = await verificationService.getVerification(verificationId);
          if (detail.success && detail.data) {
            setVerificationSession(detail.data);

            const status = detail.data.document?.analysisStatus;
            setOcrData(detail.data.ocr || detail.data.document?.ocrData || null);
            if (status === "completed") {
              setAnalyzing(false);
              toast.success("Document analyzed. OCR details extracted.");
              return;
            }

            if (status === "failed") {
              throw new Error("Document analysis failed.");
            }
          }

          await sleep(1500);
        }

        throw new Error("Document analysis timed out.");
      } catch (err) {
        const message = err.message || "Failed to analyze document.";
        setAnalysisError(message);
        toast.error(message);
        setAnalyzing(false);
      }
    };
    runAnalysis();
  }, [hasHydrated, verificationId, documentInfo, router, analyzeDocument, setVerificationSession]);

  const handleContinue = async () => {
    try {
      if (ocrData) {
        await verificationService.updateOcrData(verificationId, {
          fullName: ocrData.fullName,
          documentNumber: ocrData.documentNumber,
          dateOfBirth: ocrData.dateOfBirth,
          nationality: ocrData.nationality
        });
      }
      
      const result = await updateStep("selfie_capture");
      if (!result.success) {
        throw new Error(result.error || "Failed to approve document details.");
      }
      router.push("/verification/selfie-instructions");
    } catch (err) {
      toast.error("Failed to approve document details.");
    }
  };

  const handleRetake = () => {
    router.push("/verification/document-upload");
  };

  if (!hasHydrated || !verificationId || !documentInfo) return null;

  const analysisCompleted = documentInfo.analysisStatus === "completed" && !analysisError;
  const faceDetected = Boolean(documentInfo.faceDetected && documentInfo.extractedFaceUrl);
  const boundaryDetected = documentInfo.boundaryDetected !== false;
  const hasOcrText = Boolean(ocrData?.rawText || ocrData?.fullName || ocrData?.documentNumber);
  const qualityPassed = Number(documentInfo.qualityScore || 0) >= 0.5;
  const isUnreadable = Number(documentInfo.qualityScore || 0) < 0.15;
  const canContinue = analysisCompleted && !isUnreadable;
  const qualityChecks = [
    { label: boundaryDetected ? "Document borders detected" : "Full scan used; border not detected", passed: boundaryDetected },
    { label: "Face photo detected", passed: faceDetected },
    { label: "OCR text extracted", passed: hasOcrText },
    { label: "Image quality is usable", passed: qualityPassed },
    { label: "Low glare score", passed: Number(documentInfo.glareScore || 0) < 0.5 || qualityPassed },
    { label: "Processed image saved", passed: Boolean(documentInfo.croppedDocumentUrl) }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col">
      <VerificationStepper activeStep="document-upload" />

      <div className="flex-1 flex items-center justify-center p-6">
        {analyzing ? (
          <div className="w-full max-w-md bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-md">
            <Cpu className="h-10 w-10 text-indigo-650 dark:text-indigo-400 animate-spin mx-auto" />
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Analyzing ID document...</h3>
              <p className="text-xs text-slate-555 dark:text-slate-400 leading-normal px-4">
                Locating document boundaries, performing image rotation calibration, and parsing OCR identity details.
              </p>
            </div>
            <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden relative">
              <div className="h-full bg-indigo-600 rounded-full animate-pulse w-3/4" />
            </div>
          </div>
        ) : (
          <div className="w-full max-w-5xl bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6 shadow-md grid md:grid-cols-12 md:gap-8 md:space-y-0">
            
            {/* Image display boundary left */}
            <div className="md:col-span-6 flex flex-col gap-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Extracted Scans</h3>

              <div className="relative aspect-video w-full rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center">
                {documentInfo.croppedDocumentUrl || documentInfo.previewUrl ? (
                  <img
                    src={resolveFileUrl(documentInfo.croppedDocumentUrl || documentInfo.previewUrl)}
                    alt="Processed document scan"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <FileText className="h-10 w-10 text-slate-455" />
                )}
                <div className={`absolute inset-4 rounded-xl border-2 pointer-events-none ${boundaryDetected ? "border-emerald-500/50" : "border-amber-500/60"}`}>
                  <span className={`absolute top-2 left-2 text-white font-bold text-[9px] px-1.5 py-0.5 rounded uppercase ${boundaryDetected ? "bg-emerald-500" : "bg-amber-500"}`}>
                    {boundaryDetected ? "Borders detected" : "Full scan fallback"}
                  </span>
                </div>
              </div>

              {/* Cropped Face overlay display */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#040810] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-xl bg-slate-100 dark:bg-slate-900 overflow-hidden border border-slate-200 dark:border-slate-800 flex items-center justify-center relative">
                    {documentInfo.extractedFaceUrl ? (
                      <img src={resolveFileUrl(documentInfo.extractedFaceUrl)} alt="Cropped face portrait" className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-6 w-6 text-slate-400" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">Extracted Portrait</h4>
                    <p className="text-[10px] text-slate-450 mt-0.5">Auto-aligned facial boundaries</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded border uppercase ${faceDetected ? "text-emerald-600 bg-emerald-50 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/50" : "text-rose-600 bg-rose-50 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/50"}`}>
                  {faceDetected ? "Face detected" : "Face missing"}
                </span>
              </div>
            </div>

            {/* OCR Extracted details and Checks Right */}
            <div className="md:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold text-indigo-650 dark:text-indigo-400 uppercase tracking-wider block">Diagnostics validation</span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">Validate OCR Extracted Fields</h2>
                  <p className="text-xs text-slate-505 dark:text-slate-455 mt-1 leading-normal">
                    Review and confirm parsed identity details before biometric comparison.
                  </p>
                </div>

                {/* Parsed Fields */}
                <div className="grid grid-cols-2 gap-4 border-y border-slate-100 dark:border-slate-800 py-4 text-xs">
                  <div>
                    <label htmlFor="fullNameInput" className="text-[10px] font-semibold text-slate-400 block mb-1">Document Name</label>
                    <input
                      id="fullNameInput"
                      type="text"
                      value={ocrData?.fullName || ""}
                      onChange={(e) => setOcrData({ ...ocrData, fullName: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-xs"
                      placeholder="Enter full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="docNumberInput" className="text-[10px] font-semibold text-slate-400 block mb-1">Document Number</label>
                    <input
                      id="docNumberInput"
                      type="text"
                      value={ocrData?.documentNumber || ""}
                      onChange={(e) => setOcrData({ ...ocrData, documentNumber: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-xs"
                      placeholder="Enter CNIC number"
                    />
                  </div>
                  <div>
                    <label htmlFor="dobInput" className="text-[10px] font-semibold text-slate-400 block mb-1">Date of Birth</label>
                    <input
                      id="dobInput"
                      type="text"
                      value={ocrData?.dateOfBirth || ""}
                      onChange={(e) => setOcrData({ ...ocrData, dateOfBirth: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-xs"
                      placeholder="DD.MM.YYYY"
                    />
                  </div>
                  <div>
                    <label htmlFor="nationalityInput" className="text-[10px] font-semibold text-slate-400 block mb-1">Nationality</label>
                    <input
                      id="nationalityInput"
                      type="text"
                      value={ocrData?.nationality || ""}
                      onChange={(e) => setOcrData({ ...ocrData, nationality: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-xs"
                      placeholder="Enter nationality"
                    />
                  </div>
                </div>

                {analysisError && (
                  <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/20 dark:text-rose-300">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>{analysisError} Retake the document with the full card visible and readable.</span>
                  </div>
                )}

                {analysisCompleted && (!boundaryDetected || !faceDetected || !hasOcrText) && (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-250 bg-amber-50 p-3 text-xs text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-300">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                    <div className="space-y-1">
                      <span className="font-bold block text-[11px] text-amber-800 dark:text-amber-400">Pipeline Alerts:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-[10px] text-amber-750 dark:text-amber-400">
                        {!boundaryDetected && <li>Card border not detected. Full image scan was used instead.</li>}
                        {!faceDetected && <li>Face photo not detected. A fallback region was cropped automatically.</li>}
                        {!hasOcrText && <li>OCR text not extracted. Please type in details manually below.</li>}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Checklist */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Document Quality Checklist:</h4>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-350">
                    {qualityChecks.map((check, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 font-medium">
                        {check.passed ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        ) : (
                          <X className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                        )}
                        <span>{check.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions footer */}
              <div className="flex items-center gap-3 border-t border-slate-100 dark:border-slate-805 pt-4">
                <button
                  onClick={handleRetake}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-505 hover:text-slate-755 py-3 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-4.5 w-4.5" /> Retake
                </button>
                <button
                  onClick={handleContinue}
                  disabled={!canContinue}
                  className="flex-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 disabled:bg-slate-300 disabled:cursor-not-allowed dark:disabled:bg-slate-800 text-white font-semibold text-xs py-3 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors"
                >
                  Confirm & Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

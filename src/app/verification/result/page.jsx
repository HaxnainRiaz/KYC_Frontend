"use client";
import VerificationStepper from "@/components/verification/VerificationStepper";
import { useRouter } from "next/navigation";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { useVerificationStore } from "@/stores/verification.store";
import { useEffect } from "react";
import { BadgeCheck, AlertTriangle, AlertOctagon, ArrowRight, Download, RefreshCw, HelpCircle } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function ResultPage() {
  const router = useRouter();
  const { verificationId, startSession, clearSession } = useVerificationSession();
  const result = useVerificationStore((s) => s.result);

  useEffect(() => {
    if (!verificationId || !result) {
      router.replace("/dashboard");
    }
  }, [verificationId, result, router]);

  const handleTryAgain = async () => {
    try {
      clearSession();
      const res = await startSession();
      if (res.success) {
        toast.info("Retrying verification: new session started.");
        router.push("/verification/start");
      } else {
        toast.error(res.error || "Failed to start new attempt.");
      }
    } catch (err) {
      toast.error("Failed to start new attempt.");
    }
  };

  const handleDownloadReceipt = () => {
    toast.success("Receipt downloaded: verifyid-receipt.pdf");
  };

  if (!result) return null;

  const status = result.status || result.finalStatus;
  const percent = (value) => {
    const numeric = Number(value);
    return Number.isFinite(numeric) ? `${Math.round(numeric * 100)}%` : "N/A";
  };
  const checks = [
    { label: "Liveness spoof check", val: percent(result.livenessScore), passed: result.livenessScore >= 0.85 },
    { label: "Portrait similarity match", val: percent(result.faceSimilarityScore), passed: result.faceSimilarityScore >= 0.75 },
    { label: "Document quality check", val: percent(result.documentQualityScore), passed: result.documentQualityScore >= 0.7 },
    { label: "OCR data extraction", val: percent(result.ocrConfidenceScore), passed: result.ocrConfidenceScore >= 0.8 }
  ];
  const riskFlags = result.riskFlags?.length ? result.riskFlags : ["No detailed risk flags returned."];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col">
      <VerificationStepper activeStep="result" />

      <div className="flex-1 flex items-center justify-center p-6">
        {status === "verified" && (
          <div className="w-full max-w-md bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-650 dark:bg-emerald-950/20 dark:text-emerald-400 mx-auto">
              <BadgeCheck className="h-7 w-7" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Verification Successful</h1>
              <p className="text-xs text-slate-550 dark:text-slate-400 leading-normal pr-4">
                Your biometrics matched document records. Account identity compliance successfully processed.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-2.5 text-xs text-left">
              {checks.map((c, idx) => (
                <div key={idx} className="flex justify-between items-center text-slate-650 dark:text-slate-450">
                  <span>{c.label}:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{c.val}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <button
                onClick={handleDownloadReceipt}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 py-3.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              >
                <Download className="h-4 w-4" /> Download Receipt PDF
              </button>
              <Link
                href="/dashboard"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-3.5 shadow-md shadow-indigo-600/10 transition-colors"
              >
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}

        {status === "rejected" && (
          <div className="w-full max-w-md bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 mx-auto">
              <AlertOctagon className="h-7 w-7" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Verification Failed</h1>
              <p className="text-xs text-slate-550 dark:text-slate-400 leading-normal pr-4">
                {result.decisionReason || "Our computer vision model flagged one or more security exceptions in your submission."}
              </p>
            </div>

            <div className="p-4 bg-rose-50/30 dark:bg-rose-950/10 border border-rose-100/50 dark:border-rose-900/30 rounded-2xl text-xs text-left space-y-2.5">
              <h4 className="font-bold text-rose-700 dark:text-rose-400">Identified Exceptions:</h4>
              <ul className="list-disc pl-4 space-y-1 text-slate-650 dark:text-slate-400">
                {riskFlags.map((flag) => (
                  <li key={flag}>{flag}</li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-2 pt-2 text-slate-650 dark:text-slate-400">
                <span>Similarity: <b>{percent(result.faceSimilarityScore)}</b></span>
                <span>Liveness: <b>{percent(result.livenessScore)}</b></span>
                <span>Document: <b>{percent(result.documentQualityScore)}</b></span>
                <span>OCR: <b>{percent(result.ocrConfidenceScore)}</b></span>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <button
                onClick={handleTryAgain}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-3.5 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors"
              >
                <RefreshCw className="h-4 w-4" /> Try Again
              </button>
              <Link
                href="/support"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 py-3.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              >
                <HelpCircle className="h-4 w-4" /> Contact Support
              </Link>
            </div>
          </div>
        )}

        {status === "manual_review" && (
          <div className="w-full max-w-md bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 mx-auto">
              <AlertTriangle className="h-7 w-7" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Manual Review Required</h1>
              <p className="text-xs text-slate-550 dark:text-slate-400 leading-normal px-2">
                {result.decisionReason || "Your biometric coordinates matched with borderlines. A compliance operator is reviewing your session scans."}
              </p>
            </div>

            <p className="text-xs text-slate-500 leading-normal bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl">
              Similarity: {percent(result.faceSimilarityScore)} | Liveness: {percent(result.livenessScore)} | Document: {percent(result.documentQualityScore)} | OCR: {percent(result.ocrConfidenceScore)}
            </p>

            <div className="pt-2">
              <Link
                href="/dashboard"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-3.5 shadow-md shadow-indigo-600/10 transition-colors"
              >
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";
import VerificationStepper from "@/components/verification/VerificationStepper";
import { useRouter } from "next/navigation";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { useProcessingPolling } from "@/hooks/useProcessingPolling";
import { useVerificationStore } from "@/stores/verification.store";
import { useEffect } from "react";
import { Loader2, CheckCircle2, AlertTriangle, AlertOctagon, Cpu, RotateCcw, LayoutDashboard } from "lucide-react";
import { toast } from "sonner";

const PIPELINE_STEPS = [
  { key: "upload", label: "Uploading document media scan" },
  { key: "quality", label: "Analyzing document quality threshold" },
  { key: "face_extract", label: "Extracting document portrait image" },
  { key: "ocr", label: "Extracting identification OCR parameters" },
  { key: "selfie", label: "Analyzing selfie recording stream" },
  { key: "liveness", label: "Validating active liveness indicators" },
  { key: "compare", label: "Facial similarity comparison matching" },
  { key: "decision", label: "Generating compliance status output" }
];

export default function ProcessingPage() {
  const router = useRouter();
  const { verificationId } = useVerificationSession();
  const processingSteps = useVerificationStore((s) => s.processingSteps);
  const result = useVerificationStore((s) => s.result);
  const hasHydrated = useVerificationStore((s) => s._hasHydrated);
  const { isPolling, error, terminalStatus, retryProcessing } = useProcessingPolling();

  useEffect(() => {
    if (hasHydrated && !verificationId) {
      router.replace("/dashboard");
    }
  }, [hasHydrated, verificationId, router]);

  useEffect(() => {
    if (!isPolling && result) {
      toast.success("Identity analysis completed.");
      router.push("/verification/result");
    }
  }, [isPolling, result, router]);

  if (!hasHydrated || !verificationId) return null;

  const stepsToRender = processingSteps && processingSteps.length > 0 
    ? processingSteps 
    : PIPELINE_STEPS.map(s => ({ step: s.key, label: s.label, status: "pending" }));

  const getStepIcon = (status) => {
    switch (status) {
      case "running":
        return <Loader2 className="h-4.5 w-4.5 animate-spin text-indigo-650 shrink-0" />;
      case "success":
        return <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />;
      case "warning":
      case "manual_review":
        return <AlertTriangle className="h-4.5 w-4.5 text-amber-500 shrink-0" />;
      case "failed":
        return <AlertOctagon className="h-4.5 w-4.5 text-rose-500 shrink-0" />;
      default:
        return <div className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0 mx-1.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col">
      <VerificationStepper activeStep="processing" />

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-xl bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-6 shadow-md">
          <div className="text-center space-y-2">
            <Cpu className="h-10 w-10 text-indigo-655 dark:text-indigo-400 animate-pulse mx-auto" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">AI Processing Pipeline</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Please keep this window open while we run compliance tests.
            </p>
          </div>

          {/* Stepper Pipeline list */}
          <div className="space-y-3.5 border-t border-slate-100 dark:border-slate-850 pt-6">
            {stepsToRender.map((step, idx) => {
              const status = step.status;
              return (
                <div
                  key={step.step || idx}
                  className={`flex items-center justify-between text-xs py-1 transition-all duration-200 ${
                    status === "running" ? "font-bold text-indigo-600 dark:text-indigo-400" : "text-slate-550 dark:text-slate-400"
                  }`}
                >
                  <span>{step.label}</span>
                  {getStepIcon(status)}
                </div>
              );
            })}
          </div>

          {error && !isPolling && (
            <div className="mt-4 flex flex-col items-center gap-3">
              <div className="p-3 w-full rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-455 text-xs font-medium border border-rose-100 dark:border-rose-900/50 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
              <button
                onClick={retryProcessing}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" /> Retry Processing
              </button>
              <button
                onClick={() => router.push("/dashboard")}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                <LayoutDashboard className="h-4 w-4" /> Return to dashboard
              </button>
            </div>
          )}

          {!error && isPolling && (
            <p className="text-center text-[11px] text-slate-400">Current status: {terminalStatus || "processing"}</p>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { key: "consent", label: "Biometric Consent" },
  { key: "document", label: "Document Scan" },
  { key: "selfie", label: "Liveness Selfie" },
  { key: "processing", label: "AI Analysis" },
  { key: "result", label: "Completion" }
];

export default function VerificationStepper({ activeStep }) {
  // Map current step keys to progress values
  const getActiveIndex = () => {
    switch (activeStep) {
      case "consent":
      case "device-check":
        return 0;
      case "document-upload":
      case "document-review":
        return 1;
      case "selfie-instructions":
      case "selfie-capture":
        return 2;
      case "processing":
        return 3;
      case "result":
        return 4;
      default:
        return 0;
    }
  };

  const activeIdx = getActiveIndex();

  return (
    <div className="w-full py-4 border-b border-slate-200 bg-white/70 backdrop-blur dark:border-slate-800 dark:bg-[#030712]/70 px-6 sticky top-16 z-20">
      <div className="mx-auto max-w-3xl flex items-center justify-between">
        {STEPS.map((st, idx) => {
          const isCompleted = idx < activeIdx;
          const isActive = idx === activeIdx;

          return (
            <div key={st.key} className="flex items-center flex-1 last:flex-initial">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold transition-all border",
                    isCompleted
                      ? "bg-emerald-600 border-emerald-650 text-white"
                      : isActive
                      ? "bg-indigo-600 border-indigo-650 text-white shadow-md shadow-indigo-600/10"
                      : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400"
                  )}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : idx + 1}
                </div>
                <span
                  className={cn(
                    "hidden md:inline text-xs font-semibold whitespace-nowrap",
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400"
                      : isCompleted
                      ? "text-slate-800 dark:text-slate-200"
                      : "text-slate-400"
                  )}
                >
                  {st.label}
                </span>
              </div>

              {idx < STEPS.length - 1 && (
                <div
                  className={cn(
                    "h-[1.5px] flex-1 mx-4 hidden md:block",
                    idx < activeIdx ? "bg-emerald-500" : "bg-slate-200 dark:bg-slate-800"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

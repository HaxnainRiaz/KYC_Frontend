"use client";
import VerificationStepper from "@/components/verification/VerificationStepper";
import { useRouter } from "next/navigation";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { useState, useEffect } from "react";
import { ArrowRight, Lock } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function ConsentPage() {
  const router = useRouter();
  const { verificationId, updateStep } = useVerificationSession();

  const [consents, setConsents] = useState({
    docUpload: false,
    selfieVideo: false,
    biometricsUse: false,
    privacyTerms: false
  });

  useEffect(() => {
    if (!verificationId) {
      router.replace("/dashboard");
    }
  }, [verificationId, router]);

  const handleCheckboxChange = (field) => {
    setConsents((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const isAllChecked = consents.docUpload && consents.selfieVideo && consents.biometricsUse && consents.privacyTerms;

  const handleContinue = async () => {
    if (!isAllChecked) return;
    try {
      const result = await updateStep("device_check");
      if (!result.success) {
        throw new Error(result.error || "Failed to register consent.");
      }
      toast.success("Biometric consent processed successfully.");
      router.push("/verification/device-check");
    } catch (err) {
      toast.error("Failed to register consent.");
    }
  };

  if (!verificationId) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col">
      <VerificationStepper activeStep="consent" />

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-6 shadow-md">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block">Step 01 of 03</span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Consent for Biometric Processing</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Before capturing biometric media files, regulations require explicit authorization.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { key: "docUpload", text: "I agree to upload my government-issued identity document." },
              { key: "selfieVideo", text: "I agree to capture a selfie video to verify liveness credentials." },
              { key: "biometricsUse", text: "I understand my face portrait coordinates will be processed to compare against ID photos." },
              { key: "privacyTerms", text: "I agree to the privacy policy, cookie policies, and regulatory data terms." }
            ].map((item) => (
              <label key={item.key} className="flex items-start gap-3 p-3.5 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-900 border border-slate-100 dark:border-slate-850 cursor-pointer select-none transition-colors">
                <input
                  type="checkbox"
                  checked={consents[item.key]}
                  onChange={() => handleCheckboxChange(item.key)}
                  className="rounded border-slate-350 dark:border-slate-850 text-indigo-600 focus:ring-indigo-500 mt-0.5"
                />
                <span className="text-xs text-slate-650 dark:text-slate-300 font-medium leading-relaxed">
                  {item.text}
                </span>
              </label>
            ))}
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-850 flex items-center gap-2 text-[10px] text-slate-450">
            <Lock className="h-4 w-4 text-indigo-500 shrink-0" />
            <span>Biometric metadata models are isolated and purged upon verification conclusion.</span>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-slate-150 dark:border-slate-800">
            <Link href="/dashboard" className="flex-1 text-center text-xs font-semibold text-slate-505 hover:text-slate-705 py-3 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors">
              Cancel
            </Link>
            <button
              onClick={handleContinue}
              disabled={!isAllChecked}
              className="flex-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white font-semibold text-xs py-3 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Accept & Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

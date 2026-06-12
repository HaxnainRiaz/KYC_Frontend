"use client";
import VerificationStepper from "@/components/verification/VerificationStepper";
import { useRouter } from "next/navigation";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { useEffect } from "react";
import { ArrowRight, Eye, Video, Sun, UserCheck, ShieldCheck } from "lucide-react";

export default function SelfieInstructionsPage() {
  const router = useRouter();
  const { verificationId } = useVerificationSession();

  useEffect(() => {
    if (!verificationId) {
      router.replace("/dashboard");
    }
  }, [verificationId, router]);

  const handleStartCamera = () => {
    router.push("/verification/selfie-capture");
  };

  if (!verificationId) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col">
      <VerificationStepper activeStep="selfie-instructions" />

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-6 shadow-md">
          
          <div className="space-y-2 text-center pb-2">
            <span className="text-[10px] font-bold text-indigo-655 dark:text-indigo-400 uppercase tracking-widest block">Step 03 of 03</span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Liveness Verification</h2>
            <p className="text-xs text-slate-505 dark:text-slate-400 leading-normal px-4">
              Next, we will verify your presence to make sure that no static photos or prerecorded feeds are being used.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 text-xs">
            {[
              { text: "Overhead lighting", icon: Sun, desc: "Illuminate details clearly" },
              { text: "Remove masks/caps", icon: Eye, desc: "No sunglasses or accessories" },
              { text: "Look straight", icon: UserCheck, desc: "Face directly to lens" },
              { text: "Camera permissions", icon: ShieldCheck, desc: "Allow browser prompt" }
            ].map((inst, idx) => {
              const Icon = inst.icon;
              return (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl flex flex-col gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 shrink-0">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white leading-tight">{inst.text}</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">{inst.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-slate-150 dark:border-slate-800">
            <button
              onClick={() => router.push("/verification/document-review")}
              className="flex-1 text-center text-xs font-semibold text-slate-505 hover:text-slate-755 py-3 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleStartCamera}
              className="flex-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white font-semibold text-xs py-3 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors"
            >
              <Video className="h-4.5 w-4.5" /> Start Camera
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useRouter } from "next/navigation";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { ShieldCheck, ArrowRight, Smartphone, Camera } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function VerificationStartPage() {
  const router = useRouter();
  const { startSession } = useVerificationSession();

  const handleContinue = async () => {
    try {
      const res = await startSession();
      if (!res.success) {
        toast.error(res.error || "Failed to start session.");
        return;
      }
      router.push("/verification/consent");
    } catch (err) {
      toast.error("Failed to start session.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-6 shadow-md">
        <div className="text-center space-y-2 pb-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-500 text-white mb-2">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Verify Your Identity</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal pr-6">
            Confirm your compliance status using document scans, WebRTC liveness prompts, and face-matching checkpoints.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-450 uppercase tracking-wider">Before starting, ensure you have:</h3>
          
          <div className="space-y-3">
            {[
              { title: "Valid Government ID scan", desc: "Unexpired passport, state driver's license or identity card", icon: Smartphone },
              { title: "Working Webcam and camera permissions", desc: "Desktop/phone camera to perform liveness video verification", icon: Camera },
              { title: "Clear ambient illumination room settings", desc: "Good overhead lighting, remove sunglasses or face mask", icon: ShieldCheck }
            ].map((req, idx) => {
              const Icon = req.icon;
              return (
                <div key={idx} className="flex gap-3 items-start p-3 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{req.title}</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{req.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-slate-150 dark:border-slate-800">
          <Link href="/dashboard" className="flex-1 text-center text-xs font-semibold text-slate-500 hover:text-slate-700 py-3 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors">
            Cancel
          </Link>
          <button
            onClick={handleContinue}
            className="flex-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-3 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

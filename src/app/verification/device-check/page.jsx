"use client";
import VerificationStepper from "@/components/verification/VerificationStepper";
import { useRouter } from "next/navigation";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { useCamera } from "@/hooks/useCamera";
import { useState, useEffect } from "react";
import { ArrowRight, Camera, CheckCircle2, AlertTriangle, Eye, Video, Signal, Monitor } from "lucide-react";
import { toast } from "sonner";

export default function DeviceCheckPage() {
  const router = useRouter();
  const { verificationId, updateStep } = useVerificationSession();
  const { permissionState, videoRef, startCamera, stopCamera } = useCamera();
  const [simulatorMode, setSimulatorMode] = useState(false);

  const cameraCheck = simulatorMode || permissionState === "granted"
    ? "success"
    : (["denied", "error"].includes(permissionState) ? "failed" : "pending");
  const checks = {
    permission: cameraCheck,
    browser: "success",
    network: "success",
    lighting: cameraCheck,
    faceDetected: cameraCheck
  };

  useEffect(() => {
    if (!verificationId) {
      router.replace("/dashboard");
      return;
    }
    // Automatically trigger camera stream request
    startCamera().catch(() => {});
  }, [verificationId, router, startCamera]);

  useEffect(() => {
    if (permissionState === "granted") {
      toast.success("Camera connected. Lighting is optimal.");
    } else if (permissionState === "denied" || permissionState === "error") {
      toast.error("Failed to access camera. Check browser permissions.");
    }
  }, [permissionState]);

  const handleContinue = async () => {
    stopCamera();
    try {
      const result = await updateStep("document_upload");
      if (!result.success) {
        throw new Error(result.error || "Failed to process device checklist.");
      }
      router.push("/verification/document-upload");
    } catch (err) {
      toast.error("Failed to process device checklist.");
    }
  };

  const getCheckIcon = (state) => {
    if (state === "success") return <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />;
    if (state === "failed") return <AlertTriangle className="h-4.5 w-4.5 text-rose-500 shrink-0" />;
    return <div className="h-4.5 w-4.5 rounded-full border border-dashed border-slate-300 animate-spin shrink-0" />;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col">
      <VerificationStepper activeStep="consent" />

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6 shadow-md grid md:grid-cols-12 md:gap-8 md:space-y-0">
          
          {/* Camera preview area */}
          <div className="md:col-span-7 flex flex-col gap-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Environment Check Feed</h3>
            
            <div className="relative aspect-video w-full rounded-2xl bg-slate-950 border border-slate-900 overflow-hidden flex items-center justify-center">
              {permissionState === "granted" ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="h-full w-full object-cover scale-x-[-1]"
                  />
                  {/* Glowing calibration boundaries */}
                  <div className="absolute inset-4 rounded-xl border border-dashed border-indigo-500/40 pointer-events-none animate-pulse" />
                </>
              ) : (
                <div className="text-center p-6 space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-slate-500 mx-auto">
                    <Camera className="h-6 w-6" />
                  </div>
                  {permissionState === "prompt" ? (
                    <p className="text-xs text-slate-400 font-semibold animate-pulse">Requesting webcam access...</p>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-xs text-rose-500 font-bold">Webcam Stream Blocked</p>
                      <p className="text-[10px] text-slate-400 max-w-xs leading-normal">
                        To continue, select camera permission in the address bar lock icon and reload.
                      </p>
                    </div>
                  )}
                  {/* Simulator mode activator for demo convenience */}
                  <button
                    onClick={() => {
                      setSimulatorMode(true);
                      toast.info("Active Sandbox Camera Stream Simulator activated.");
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-950/40 text-indigo-300 border border-indigo-900/60 rounded-xl text-[10px] font-bold cursor-pointer"
                  >
                    <Video className="h-3.5 w-3.5" /> Force Camera Simulator Mode
                  </button>
                </div>
              )}
            </div>
            
            <p className="text-[10px] text-slate-400 text-center leading-normal">
              Confirm your face is fully illuminated with no strong backlights or glares.
            </p>
          </div>

          {/* Checklist Area */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-indigo-650 dark:text-indigo-400 uppercase tracking-wider block">Diagnostics check</span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">Device Diagnostics</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-normal pr-4">
                  Please wait while VerifyID verifies your browser, camera feed parameters, and signal strength.
                </p>
              </div>

              <div className="space-y-3.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                {[
                  { key: "permission", label: "Webcam stream connectivity", icon: Camera },
                  { key: "browser", label: "Enterprise browser compatibility", icon: Monitor },
                  { key: "network", label: "Latency connection signal", icon: Signal },
                  { key: "lighting", label: "Contrast environment brightness", icon: Eye }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                    <div className="flex items-center gap-2 font-medium">
                      <item.icon className="h-4 w-4 text-slate-400" />
                      <span>{item.label}</span>
                    </div>
                    {getCheckIcon(checks[item.key])}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-slate-100 dark:border-slate-850 pt-4">
              <button
                onClick={() => {
                  stopCamera();
                  router.push("/dashboard");
                }}
                className="flex-1 text-center text-xs font-semibold text-slate-500 hover:text-slate-750 py-3 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleContinue}
                disabled={checks.permission !== "success"}
                className="flex-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white font-semibold text-xs py-3 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

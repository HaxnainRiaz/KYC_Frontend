"use client";
import VerificationStepper from "@/components/verification/VerificationStepper";
import { useRouter } from "next/navigation";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { selfieService } from "@/services/selfie.service";
import { useSelfieRecorder } from "@/hooks/useSelfieRecorder";
import { useCamera } from "@/hooks/useCamera";
import { useVerificationStore } from "@/stores/verification.store";
import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, Video, Camera, Cpu, Sparkles, CheckSquare, ShieldCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function SelfieCapturePage() {
  const router = useRouter();
  const { verificationId } = useVerificationSession();
  const { stream, permissionState, error, videoRef, startCamera, stopCamera } = useCamera();
  const setSelfie = useVerificationStore((state) => state.setSelfie);
  const [simulatorMode, setSimulatorMode] = useState(false);
  const [storeLoading, setStoreLoading] = useState(false);
  const uploadStartedRef = useRef(false);

  const handleRecordingComplete = useCallback(async (videoBlob) => {
    if (uploadStartedRef.current) return;
    uploadStartedRef.current = true;
    toast.success("Selfie video recorded successfully. Uploading...");
    setStoreLoading(true);
    try {
      const challengeSequence = "align,blink,turn_left,turn_right,smile";
      const file = new File([videoBlob], "selfie.webm", { type: "video/webm" });
      const res = await selfieService.uploadSelfieVideo({ file, verificationId, challengeSequence });
      if (res.success || res.data) {
        if (res.data?.selfie) {
          setSelfie(res.data);
        }
        router.push("/verification/processing");
      } else {
        uploadStartedRef.current = false;
        toast.error("Failed to upload selfie video.");
      }
    } catch (err) {
      uploadStartedRef.current = false;
      toast.error("Failed to upload selfie video.");
    } finally {
      setStoreLoading(false);
    }
  }, [verificationId, router, setSelfie]);

  const {
    recordingState,
    challengeIndex,
    countdown,
    liveFeedback,
    activeChallenge,
    challenges,
    startRecording,
    stopRecording
  } = useSelfieRecorder(simulatorMode ? null : stream, handleRecordingComplete);

  useEffect(() => {
    if (!verificationId) {
      router.replace("/dashboard");
      return;
    }
    startCamera().catch((err) => {
      console.warn("Camera access failed:", err);
      if (process.env.NEXT_PUBLIC_ENABLE_CAMERA_SIMULATOR === "true") {
        setSimulatorMode(true);
      } else {
        toast.error("Camera access is required for liveness verification.");
      }
    });
  }, [verificationId, router, startCamera]);

  const handleStart = () => {
    if (!stream && !simulatorMode) {
      toast.error("Camera is not ready. Allow camera access and try again.");
      return;
    }
    startRecording();
    toast.info("Biometric liveness challenge started.");
  };

  if (!verificationId) return null;

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      <VerificationStepper activeStep="selfie-capture" />

      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        <div className="w-full max-w-2xl bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl relative">
          
          {/* Header metadata */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-indigo-400" />
              <span className="text-xs font-bold text-slate-350 tracking-wider">Liveness Capture Node</span>
            </div>
            <span className="text-[10px] font-bold text-indigo-400 bg-indigo-950/40 border border-indigo-900/60 px-2 py-0.5 rounded uppercase">
              {simulatorMode ? "Sandbox Simulator Active" : "WebRTC Hardware Link"}
            </span>
          </div>

          {/* Camera display frame */}
          <div className="relative aspect-[4/3] w-full rounded-2xl bg-slate-990 border border-slate-900 overflow-hidden flex items-center justify-center">
            
            {/* Live stream */}
            {!simulatorMode && permissionState === "granted" && (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="h-full w-full object-cover scale-x-[-1]"
              />
            )}

            {/* Simulator Mode animation */}
            {(simulatorMode || permissionState !== "granted") && (
              <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center text-center p-8 space-y-4">
                <div className="relative h-44 w-44 rounded-full border border-dashed border-indigo-500/50 flex items-center justify-center">
                  <div className="absolute inset-4 rounded-full border border-indigo-400/30 animate-ping" />
                  <div className="absolute inset-8 rounded-full border border-cyan-400/20 animate-pulse" />
                  <Sparkles className="h-10 w-10 text-indigo-400" />
                </div>
                <div className="space-y-1 z-10">
                  <p className="text-xs text-slate-400 font-bold">Simulator face scan stream</p>
                  <p className="text-[10px] text-slate-500 leading-normal max-w-xs">
                    Auto-capturing liveness templates to demonstrate biometric decision nodes.
                  </p>
                </div>
              </div>
            )}

            {/* Futuristic face oval mask */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              {/* Semi-transparent grey mask outside face oval */}
              <div className="absolute inset-0 bg-slate-950/70" />
              
              {/* Glowing face oval border frame */}
              <div className="relative h-[250px] w-[200px] rounded-[50%/40%] border-2 border-indigo-500/80 bg-transparent shadow-[0_0_50px_rgba(79,70,229,0.25)] flex items-center justify-center overflow-hidden">
                
                {/* Dotted mesh grid overlay points */}
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:12px_12px] animate-pulse" />
                
                {/* Horizontal scanner light bar */}
                {recordingState === "recording" && (
                  <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent top-0 animate-[scan_2.5s_infinite_linear]" />
                )}
              </div>
            </div>

            {/* Active Challenge Overlay */}
            {recordingState === "recording" && activeChallenge && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-2 text-center text-xs font-bold shadow-lg flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
                <span>Challenge: {activeChallenge.label}</span>
                <span className="text-indigo-400 font-mono bg-indigo-950 px-2 py-0.5 rounded">{countdown}s</span>
              </div>
            )}
          </div>

          {/* Prompt Message advice Ticker */}
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-900 text-center text-xs font-semibold">
            {recordingState === "recording" ? (
              <p className="text-indigo-400 animate-pulse">{liveFeedback}</p>
            ) : recordingState === "completed" || storeLoading ? (
              <div className="flex items-center justify-center gap-2 text-emerald-400">
                <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
                <span>Uploading biometric logs...</span>
              </div>
            ) : (
              <p className="text-slate-400">Position your face inside the oval guide and click Start Challenge below.</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 border-t border-slate-800 pt-4">
            <button
              onClick={() => {
                stopCamera();
                router.push("/verification/selfie-instructions");
              }}
              disabled={recordingState === "recording"}
              className="flex-1 text-center text-xs font-semibold text-slate-400 hover:text-white py-3 rounded-xl border border-slate-850 hover:bg-slate-900 transition-colors"
            >
              Back
            </button>
            {recordingState !== "recording" ? (
              <button
                onClick={handleStart}
                disabled={storeLoading || (!stream && !simulatorMode)}
                className="flex-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-3 shadow-lg shadow-indigo-600/20 cursor-pointer transition-colors"
              >
                Start Challenge
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="flex-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs py-3 cursor-pointer transition-colors"
              >
                Abort Capture
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* CSS animation definitions */}
      <style jsx global>{`
        @keyframes scan {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }
      `}</style>
    </div>
  );
}

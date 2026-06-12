"use client";
import AppShell from "@/components/layout/AppShell";
import { verificationService } from "@/services/verification.service";
import { resolveFileUrl } from "@/utils/fileHelpers";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ShieldCheck, ArrowLeft, Calendar, FileText, BadgeCheck, AlertTriangle, AlertOctagon, User, Clock } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function VerificationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [currentSession, setCurrentSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && params.id) {
      verificationService.getVerification(params.id).then(res => {
        if (res.success && res.data) {
          setCurrentSession(res.data);
        } else {
          toast.error("Failed to load verification.");
        }
        setLoading(false);
      });
    }
  }, [params.id, mounted]);

  if (!mounted || loading || !currentSession) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <p className="text-sm font-semibold text-slate-550 dark:text-slate-400">Loading forensic details...</p>
        </div>
      </AppShell>
    );
  }

  const getStatusDisplay = (status) => {
    switch (status) {
      case "verified":
        return { label: "Verified / Passed", color: "text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-450", icon: BadgeCheck };
      case "rejected":
        return { label: "Verification Failed", color: "text-rose-700 bg-rose-50 border-rose-200 dark:bg-rose-950/30 dark:text-rose-450", icon: AlertOctagon };
      case "manual_review":
        return { label: "Under Manual Review", color: "text-amber-700 bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:text-amber-450", icon: AlertTriangle };
      default:
        return { label: "Incomplete Flow", color: "text-slate-500 bg-slate-50 border-slate-200 dark:bg-slate-800 dark:text-slate-400", icon: AlertTriangle };
    }
  };

  const statusInfo = getStatusDisplay(currentSession.status);
  const StatusIcon = statusInfo.icon;

  const scoreColor = (score) => {
    if (score >= 0.8) return "text-emerald-500";
    if (score >= 0.6) return "text-amber-500";
    return "text-rose-500";
  };

  const scoreBg = (score) => {
    if (score >= 0.8) return "bg-emerald-500";
    if (score >= 0.6) return "bg-amber-500";
    return "bg-rose-500";
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Back and Page header */}
        <div className="space-y-4">
          <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 font-semibold transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-850 pb-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Session: <span className="font-mono text-indigo-600 dark:text-indigo-400 font-bold">{currentSession._id || currentSession.id}</span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Started on {new Date(currentSession.createdAt).toLocaleString()}
              </p>
            </div>
            <div className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-bold ${statusInfo.color}`}>
              <StatusIcon className="h-4 w-4" />
              {statusInfo.label}
            </div>
          </div>
        </div>

        {/* Dynamic analysis charts */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: "Face Similarity Score", val: currentSession.faceSimilarityScore, desc: "Portraits similarity rating" },
            { label: "Liveness Confidence", val: currentSession.livenessScore, desc: "Spoof check rating" },
            { label: "OCR Data Confidence", val: currentSession.ocrConfidence, desc: "Text reading validation" }
          ].map((score, idx) => (
            <div key={idx} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13]">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{score.desc}</span>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-350">{score.label}</span>
                <span className={`text-xl font-black ${scoreColor(score.val)}`}>
                  {score.val > 0 ? `${Math.round(score.val * 100)}%` : "0%"}
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${scoreBg(score.val)}`} style={{ width: `${(score.val || 0) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Visual match forensic side-by-side section */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Photos match crops */}
          <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Facial Comparison Crops</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">ID Document portrait</span>
                <div className="h-40 w-full rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center relative">
                  {currentSession.document?.extractedFaceUrl ? (
                    <img src={resolveFileUrl(currentSession.document.extractedFaceUrl)} alt="Document face" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-10 w-10 text-slate-350" />
                  )}
                </div>
              </div>
              <div className="space-y-2 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Selfie captured frame</span>
                <div className="h-40 w-full rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center relative">
                  {currentSession.selfie?.bestFrameUrl ? (
                    <img src={resolveFileUrl(currentSession.selfie.bestFrameUrl)} alt="Selfie capture" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-10 w-10 text-slate-350" />
                  )}
                </div>
              </div>
            </div>

            {/* Risk indicators list */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">Evaluated Risk Flags</h4>
              {currentSession.riskFlags && currentSession.riskFlags.length > 0 ? (
                <div className="space-y-1.5">
                  {currentSession.riskFlags.map((flag, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-rose-600 dark:text-rose-400 font-medium">
                      <AlertOctagon className="h-3.5 w-3.5" />
                      <span>{flag}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-emerald-500 font-semibold flex items-center gap-1.5">
                  <BadgeCheck className="h-4 w-4" />
                  No high-risk biometric flags detected.
                </p>
              )}
            </div>
          </div>

          {/* OCR values card and timeline logs */}
          <div className="lg:col-span-7 space-y-6">
            {/* OCR Data */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Extracted Identification OCR</h3>
              {currentSession.document?.ocrData ? (
                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  {[
                    { label: "Document Name", value: currentSession.document.ocrData.fullName },
                    { label: "Document ID Number", value: currentSession.document.ocrData.documentNumber },
                    { label: "Date of Birth", value: currentSession.document.ocrData.dateOfBirth },
                    { label: "Sex / Gender", value: currentSession.document.ocrData.sex },
                    { label: "Document Expiry Date", value: currentSession.document.ocrData.expiryDate },
                    { label: "Country Origin", value: currentSession.document.ocrData.nationality }
                  ].map((field, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">{field.label}</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{field.value || "Not found"}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 font-medium">OCR processing details not loaded for incomplete sessions.</p>
              )}
            </div>

            {/* Timeline */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Session Event Logs</h3>
              <div className="relative border-l border-slate-200 dark:border-slate-800 pl-4 space-y-5 text-xs text-slate-500">
                <div className="relative">
                  <span className="absolute -left-[21px] top-0 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <p className="font-semibold text-slate-800 dark:text-slate-200">Verification Session Completed</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {currentSession.completedAt ? new Date(currentSession.completedAt).toLocaleTimeString() : "Pending final check"}
                  </p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] top-0 h-2.5 w-2.5 rounded-full bg-indigo-500" />
                  <p className="font-semibold text-slate-800 dark:text-slate-200">Liveness challenges checked & biometric frame generated</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Challenges completed: blink, turn_left</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] top-0 h-2.5 w-2.5 rounded-full bg-indigo-500" />
                  <p className="font-semibold text-slate-800 dark:text-slate-200">Identity document uploaded & OCR data parsed</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">File size validated, type match verified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

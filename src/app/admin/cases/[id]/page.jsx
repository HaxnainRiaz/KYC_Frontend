"use client";
import AppShell from "@/components/layout/AppShell";
import { adminService } from "@/services/admin.service";
import { resolveFileUrl } from "@/utils/fileHelpers";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ArrowLeft, User, Check, AlertOctagon, HelpCircle, FileText, Send, UserCheck, ShieldAlert, Cpu } from "lucide-react";
import { toast } from "sonner";

export default function AdminCaseDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [note, setNote] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    if (params.id) {
      const fetchCase = async () => {
        try {
          const res = await adminService.getCaseDetail(params.id);
          if (res.success && res.data) {
            setItem(res.data);
          } else {
            toast.error("Failed to load review case details.");
            router.push("/admin/cases");
          }
        } catch (err) {
          toast.error("Failed to load review case details.");
          router.push("/admin/cases");
        } finally {
          setLoading(false);
        }
      };
      fetchCase();
    }
  }, [params.id, router]);

  const handleAction = async (decision) => {
    setSubmitLoading(true);
    try {
      if (decision === "approve") {
        const res = await adminService.approveCase(item._id || item.id, { note });
        if (res.success) toast.success("Case approved. Identity marked as compliant.");
        else toast.error(res.error || "Failed to submit review action.");
      } else {
        const res = await adminService.rejectCase(item._id || item.id, { note });
        if (res.success) toast.warning("Case rejected. Security alert log updated.");
        else toast.error(res.error || "Failed to submit review action.");
      }
      setSubmitLoading(false);
      router.push("/admin/cases");
    } catch (err) {
      toast.error("Failed to submit review action.");
      setSubmitLoading(false);
    }
  };

  if (loading || !item) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <p className="text-xs text-slate-500 font-semibold">Loading forensic reviewer panel...</p>
        </div>
      </AppShell>
    );
  }

  const scoreColor = (score) => {
    if (score >= 0.8) return "text-emerald-500";
    if (score >= 0.6) return "text-amber-500";
    return "text-rose-500";
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "approved":
        return "text-emerald-700 bg-emerald-50 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400";
      case "rejected":
        return "text-rose-700 bg-rose-50 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400";
      default:
        return "text-amber-700 bg-amber-50 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400";
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Back and Page Header */}
        <div className="space-y-4">
          <Link href="/admin/cases" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-650 font-semibold transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Manual Queue
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Case Forensic: <span className="font-mono text-indigo-600 dark:text-indigo-400 font-bold">{item._id || item.id}</span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Submitted by {item.userName || item.user?.fullName || "Unknown"} ({item.email || item.user?.email || "Unknown"}) on {new Date(item.submittedAt).toLocaleString()}
              </p>
            </div>
            <div className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-bold ${getStatusBadge(item.status)}`}>
              <span>Status: {item.status.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Forensic Split Layout */}
        <div className="grid lg:grid-cols-12 gap-6">
          
          {/* Left Column: ID Document details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <FileText className="h-4.5 w-4.5 text-indigo-500" /> Government ID scan
              </h3>
              
              {/* Document preview */}
              <div className="relative aspect-video w-full rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center">
                {item.document?.previewUrl ? (
                  <img src={resolveFileUrl(item.document.previewUrl)} alt="Document Scan" className="h-full w-full object-cover" />
                ) : (
                  <FileText className="h-10 w-10 text-slate-400" />
                )}
                <div className="absolute inset-4 rounded-lg border-2 border-emerald-500/50 pointer-events-none" />
              </div>

              {/* Extracted face scan details side block */}
              <div className="grid grid-cols-12 gap-4 items-center bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
                <div className="col-span-3">
                  <div className="h-14 w-14 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center relative mx-auto">
                    {item.document?.extractedFaceUrl ? (
                      <img src={resolveFileUrl(item.document.extractedFaceUrl)} alt="Extracted ID face" className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-6 w-6 text-slate-400" />
                    )}
                  </div>
                </div>
                <div className="col-span-9 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Extracted Face portrait</span>
                  <p className="text-xs text-slate-800 dark:text-slate-300 leading-normal pr-4">
                    Cropped government portrait security field.
                  </p>
                </div>
              </div>

              {/* OCR list */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Extracted OCR details</h4>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {[
                    { label: "Document Name", val: item.document?.ocrData?.fullName },
                    { label: "Document ID Number", val: item.document?.ocrData?.documentNumber },
                    { label: "Date of Birth", val: item.document?.ocrData?.dateOfBirth },
                    { label: "Country Origin", val: item.document?.ocrData?.nationality }
                  ].map((field, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">{field.label}</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-250">{field.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Selfie frame, biometric metrics & alerts */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-6">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <UserCheck className="h-4.5 w-4.5 text-indigo-500" /> Biometrics capture liveness
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Best Selfie snapshot</span>
                  <div className="h-36 w-full rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center relative">
                    {item.selfie?.bestFrameUrl ? (
                      <img src={resolveFileUrl(item.selfie.bestFrameUrl)} alt="Selfie Snapshot" className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-8 w-8 text-slate-400" />
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block text-center">Engine validation metrics</span>
                  <div className="space-y-3.5">
                    {[
                      { label: "Similarity match", val: item.faceSimilarityScore },
                      { label: "Liveness spoof check", val: item.livenessScore },
                      { label: "OCR confidence", val: item.ocrConfidence }
                    ].map((m, idx) => (
                      <div key={idx} className="text-xs">
                        <div className="flex justify-between font-semibold text-slate-650 dark:text-slate-350 mb-1">
                          <span>{m.label}:</span>
                          <span className={scoreColor(m.val)}>{Math.round(m.val * 100)}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${m.val >= 0.8 ? "bg-emerald-500" : m.val >= 0.6 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${m.val * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Risk alerts evaluated */}
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-2 text-xs">
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                  <ShieldAlert className="h-4.5 w-4.5 text-rose-550" /> Highlighted Risk Flags
                </h4>
                <div className="space-y-1.5 pl-5 list-decimal text-slate-600 dark:text-slate-350">
                  {item.riskFlags && item.riskFlags.map((flag, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                      <span>{flag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Notes and operator actions */}
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Operator Decision</h3>

              {/* Text Area */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Add Decision Notes</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Enter specific checklist failures or override justifications..."
                  rows={2}
                  className="w-full px-3 py-2 text-xs border border-slate-250 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 rounded-xl outline-none focus:border-indigo-600 transition-colors resize-none"
                />
              </div>

              {/* Dynamic Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  disabled={submitLoading || item.status !== "pending"}
                  onClick={() => handleAction("reject")}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 font-semibold text-xs py-3 hover:bg-rose-50 dark:hover:bg-rose-950/20 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <AlertOctagon className="h-4 w-4" /> Reject KYC
                </button>
                <button
                  disabled={submitLoading || item.status !== "pending"}
                  onClick={() => handleAction("approve")}
                  className="flex-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-3 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <Check className="h-4 w-4" /> Approve Identity
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

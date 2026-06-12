"use client";
import AppShell from "@/components/layout/AppShell";
import { useAuth } from "@/hooks/useAuth";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { userService } from "@/services/user.service";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ShieldCheck, ArrowRight, ShieldAlert, BadgeCheck, FileCheck2, Fingerprint, Calendar, ArrowRightLeft } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const { startSession } = useVerificationSession();
  const [sessionHistory, setSessionHistory] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await userService.getUserVerifications();
        if (res.success && res.data) {
          setSessionHistory(Array.isArray(res.data) ? res.data : (res.data.verifications || []));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoadingHistory(false);
      }
    };
    if (user) {
      loadHistory();
    }
  }, [user]);

  const handleStartVerification = async () => {
    const res = await startSession();
    if (res.success) {
      toast.success("New verification session initialized.");
      router.push("/verification/start");
    } else {
      toast.error(res.error || "Failed to initiate verification session.");
    }
  };

  const getStatusDisplay = (status) => {
    switch (status) {
      case "verified":
        return { label: "Verified", color: "text-emerald-600 bg-emerald-50 border-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/50" };
      case "rejected":
        return { label: "Rejected", color: "text-rose-600 bg-rose-50 border-rose-100 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/50" };
      case "manual_review":
        return { label: "Manual Review", color: "text-amber-600 bg-amber-50 border-amber-100 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50" };
      default:
        return { label: "Incomplete", color: "text-slate-500 bg-slate-50 border-slate-100 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700" };
    }
  };

  const latestSession = sessionHistory[0];

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Welcome header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Hello, {user?.fullName || "Jane"}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-455 mt-1">
              Check verification files, status updates, and uploaded credentials.
            </p>
          </div>
          <button
            onClick={handleStartVerification}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-5 py-3 cursor-pointer shadow-md shadow-indigo-600/10 transition-colors"
          >
            Start Identity Verification
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Dynamic Status Banner */}
        {latestSession && latestSession.status !== "incomplete" && (
          <div className={`p-6 rounded-3xl border flex items-start gap-4 ${
            latestSession.status === "verified"
              ? "bg-emerald-50/50 border-emerald-200 dark:bg-emerald-950/10 dark:border-emerald-900/50"
              : latestSession.status === "rejected"
              ? "bg-rose-50/50 border-rose-200 dark:bg-rose-950/10 dark:border-rose-900/50"
              : "bg-amber-50/50 border-amber-200 dark:bg-amber-950/10 dark:border-amber-900/50"
          }`}>
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
              latestSession.status === "verified" ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950" : latestSession.status === "rejected" ? "bg-rose-100 text-rose-600 dark:bg-rose-950" : "bg-amber-100 text-amber-600 dark:bg-amber-950"
            }`}>
              {latestSession.status === "verified" ? <BadgeCheck className="h-5 w-5" /> : <ShieldAlert className="h-5 w-5" />}
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Latest verification attempt: {latestSession.status === "verified" ? "APPROVED" : latestSession.status === "rejected" ? "FAILED" : "PENDING REVIEW"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {latestSession.status === "verified"
                  ? "Identity successfully matched using deep learning comparison. You are fully compliant."
                  : latestSession.status === "rejected"
                  ? "Biometric comparison or liveness validation failed. Please check instructions and retry upload."
                  : "Verification was flagged for manual review by our audit engine. Results will be published shortly."}
              </p>
              <div className="pt-2 flex gap-4 text-xs font-semibold">
                <Link href={`/verifications/${latestSession._id || latestSession.id}`} className="text-indigo-600 dark:text-indigo-400 hover:underline">
                  View Full Forensic Details
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Active status */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Compliance Health</span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Verification Status</h3>
              <div className="pt-4">
                {latestSession ? (
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${getStatusDisplay(latestSession.status).color}`}>
                    {getStatusDisplay(latestSession.status).label}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900 text-xs text-slate-500 font-bold">
                    Not Initiated
                  </span>
                )}
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-6 leading-normal">
              Identity check required to activate full developer API sandbox capabilities.
            </p>
          </div>

          {/* Document vault */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Files vault</span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Uploaded Documents</h3>
              <div className="pt-4 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-950 dark:text-white">
                  {(Array.isArray(sessionHistory) ? sessionHistory : []).filter(s => s.document).length}
                </span>
                <span className="text-xs text-slate-400 font-semibold">files uploaded</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-6 leading-normal">
              Passports, driver's licenses, or ID cards loaded securely inside our compliance database.
            </p>
          </div>

          {/* Security details */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">System security</span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Security & Login</h3>
              <div className="pt-3 space-y-2 text-xs">
                <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
                  <span>MFA protection:</span>
                  <span className="font-semibold text-emerald-500">Active</span>
                </div>
                <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
                  <span>Signed session token:</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-200">Enforced</span>
                </div>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-6 leading-normal">
              Session triggers warning dialog alerts after 15 minutes of user inactivity.
            </p>
          </div>
        </div>

        {/* Verification history list */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Verification History</h3>

          {sessionHistory.length === 0 ? (
            <div className="text-center py-8">
              <ShieldAlert className="h-8 w-8 text-slate-350 mx-auto" />
              <p className="text-xs text-slate-505 dark:text-slate-400 mt-2 font-medium">
                No verifications run yet. Click 'Start Identity Verification' above.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold">
                    <th className="pb-3 font-semibold">Session ID</th>
                    <th className="pb-3 font-semibold">Date started</th>
                    <th className="pb-3 font-semibold">Face Similarity</th>
                    <th className="pb-3 font-semibold">Liveness Score</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {sessionHistory.map((sess) => (
                    <tr key={sess._id || sess.id} className="text-slate-650 dark:text-slate-300">
                      <td className="py-3.5 font-semibold font-mono text-slate-900 dark:text-white">{sess._id || sess.id}</td>
                      <td className="py-3.5 flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {new Date(sess.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 font-bold">
                        {sess.faceSimilarityScore > 0 ? `${Math.round(sess.faceSimilarityScore * 100)}%` : "N/A"}
                      </td>
                      <td className="py-3.5 font-bold">
                        {sess.livenessScore > 0 ? `${Math.round(sess.livenessScore * 100)}%` : "N/A"}
                      </td>
                      <td className="py-3.5">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-semibold ${getStatusDisplay(sess.status).color}`}>
                          {getStatusDisplay(sess.status).label}
                        </span>
                      </td>
                      <td className="py-3.5 text-right font-semibold">
                        <Link href={`/verifications/${sess._id || sess.id}`} className="text-indigo-650 dark:text-indigo-400 hover:underline">
                          View details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

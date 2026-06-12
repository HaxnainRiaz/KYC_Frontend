"use client";
import AppShell from "@/components/layout/AppShell";
import { useAuth } from "@/hooks/useAuth";
import { userService } from "@/services/user.service";
import { useEffect, useState } from "react";
import { History, ShieldAlert, Calendar, FileCheck2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function VerificationsHistoryPage() {
  const { user } = useAuth();
  const [sessionHistory, setSessionHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      userService.getUserVerifications().then(res => {
        if (res.success && Array.isArray(res.data)) {
          setSessionHistory(res.data);
        } else {
          setSessionHistory([]);
        }
        setLoading(false);
      }).catch(() => {
        setSessionHistory([]);
        setLoading(false);
      });
    }
  }, [user]);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "verified":
        return "text-emerald-700 bg-emerald-50 border-emerald-250 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/50";
      case "rejected":
        return "text-rose-700 bg-rose-50 border-rose-250 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/50";
      case "manual_review":
        return "text-amber-700 bg-amber-50 border-amber-250 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50";
      default:
        return "text-slate-500 bg-slate-50 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <History className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Verification History</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Review history logs and active verification attempts.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          {sessionHistory.length === 0 ? (
            <div className="text-center py-12">
              <ShieldAlert className="h-10 w-10 text-slate-350 mx-auto" />
              <p className="text-sm font-semibold text-slate-900 dark:text-white mt-4">
                No verifications recorded.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-455 mt-1 max-w-xs mx-auto">
                Start a verification session to verify your compliance credentials.
              </p>
              <Link href="/dashboard" className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-505 transition-colors">
                Back to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="hidden sm:grid grid-cols-5 text-xs text-slate-400 font-bold border-b border-slate-100 dark:border-slate-800 pb-3">
                <span>Session ID</span>
                <span>Date Started</span>
                <span>Biometrics Match</span>
                <span>Liveness Test</span>
                <span className="text-right">Outcome</span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {Array.isArray(sessionHistory) && sessionHistory.map((sess) => (
                  <Link
                    key={sess.id}
                    href={`/verifications/${sess._id || sess.id}`}
                    className="grid sm:grid-cols-5 items-center py-4 text-xs hover:bg-slate-50/50 dark:hover:bg-slate-900/30 rounded-xl px-2 -mx-2 transition-colors cursor-pointer"
                  >
                    <div className="font-semibold font-mono text-slate-900 dark:text-white mb-1 sm:mb-0">
                      {sess._id || sess.id}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(sess.createdAt).toLocaleDateString()}
                    </div>
                    <div className="font-bold text-slate-850 dark:text-slate-200">
                      {sess.faceSimilarityScore > 0 ? `${Math.round(sess.faceSimilarityScore * 100)}%` : "N/A"}
                    </div>
                    <div className="font-bold text-slate-850 dark:text-slate-200">
                      {sess.livenessScore > 0 ? `${Math.round(sess.livenessScore * 100)}%` : "N/A"}
                    </div>
                    <div className="sm:text-right">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getStatusBadgeClass(sess.status)}`}>
                        {sess.status.toUpperCase().replace("_", " ")}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

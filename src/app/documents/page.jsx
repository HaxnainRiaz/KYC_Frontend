"use client";
import AppShell from "@/components/layout/AppShell";
import { useVerificationStore } from "@/stores/verification.store";
import { useEffect, useState } from "react";
import { FileText, ArrowRight, ShieldCheck, Download, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function DocumentsVaultPage() {
  const { sessionHistory, fetchHistory } = useVerificationStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter sessions that have document data
  const docs = Array.isArray(sessionHistory) ? sessionHistory.filter(s => s.document) : [];

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Document Vault</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Securely view, export, and check status of identity files scan.
            </p>
          </div>
        </div>

        {docs.length === 0 ? (
          <div className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center max-w-lg mx-auto">
            <FileText className="h-10 w-10 text-slate-350 mx-auto" />
            <p className="text-sm font-semibold text-slate-900 dark:text-white mt-4">
              Vault is empty
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-455 mt-1">
              Once you start a verification and upload your credentials, they will reside securely here.
            </p>
            <Link href="/dashboard" className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-505 transition-colors">
              Verify Identity Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {docs.map((sess) => (
              <div key={sess.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-650 dark:text-indigo-400 shrink-0">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight truncate max-w-[180px]">
                        {sess.document.fileName}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-mono">Session ID: {sess.id}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                    sess.status === "verified" ? "text-emerald-700 bg-emerald-50 border-emerald-100" : "text-amber-700 bg-amber-50 border-amber-100"
                  }`}>
                    {sess.status === "verified" ? "Verified" : "Pending Review"}
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">EXTRACTED NAME</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{sess.document.ocrData?.fullName || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">EXPIRY DATE</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{sess.document.ocrData?.expiryDate || "N/A"}</span>
                  </div>
                </div>

                <div className="flex gap-3 text-xs font-semibold pt-2">
                  <button className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                    <Download className="h-4 w-4" /> Download PDF
                  </button>
                  <Link href={`/verifications/${sess.id}`} className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-indigo-600 dark:text-indigo-400">
                    <ExternalLink className="h-4 w-4" /> Forensic Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}

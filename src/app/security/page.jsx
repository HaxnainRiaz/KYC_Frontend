"use client";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Lock, FileCheck2, CheckSquare, EyeOff } from "lucide-react";

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] py-16 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 font-semibold transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-xs font-semibold px-3 py-1">
            <Lock className="h-3.5 w-3.5" />
            Security & Compliance
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Bank-Grade Identity Protection
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
            VerifyID AI treats user biometric records and identification document scans with maximum privacy. We run a secure processing sandbox.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 border-t border-slate-200 dark:border-slate-800 pt-12">
          {[
            { title: "Zero-Knowledge Biometrics", desc: "Selfie video blocks are analyzed in memory using WebRTC and immediately garbage-collected. We never store raw face models in cookies or local storage.", icon: EyeOff },
            { title: "AES-256 Encrypted Scans", desc: "All documents uploaded are secured via TLS 1.3 protocols, processed through private endpoints, and previewed using short-lived signed URLs.", icon: FileCheck2 },
            { title: "Biometric Consent Gateways", desc: "Our flow strictly enforces screen consent gates prior to activating user camera streams, outlining data processing policies clearly.", icon: CheckSquare },
            { title: "Admin Audit Logging", desc: "All decisions, case status changes, and administrator logins are recorded with IP, browser headers, and session details in audit archives.", icon: ShieldCheck }
          ].map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <div key={idx} className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{sec.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{sec.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

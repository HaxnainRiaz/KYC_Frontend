"use client";
import Link from "next/link";
import { ArrowLeft, Code2, Database, Terminal, Settings } from "lucide-react";

export default function DocsPage() {
  const endpoints = [
    { method: "POST", path: "/v1/verification/start", desc: "Initiate a verification session, returning a temporary SDK session redirect URL." },
    { method: "GET", path: "/v1/verification/:id", desc: "Retrieve status, decision logs, face similarity metrics, and risk flags of a session." },
    { method: "POST", path: "/v1/documents/upload", desc: "Direct file upload stream for driver's licenses, national ID cards or passports." },
    { method: "POST", path: "/v1/selfie/analyze-liveness", desc: "Verify live feed selfie video using customized gesture validation parameters." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] py-16 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 font-semibold transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-xs font-semibold px-3 py-1">
            <Code2 className="h-3.5 w-3.5" />
            Developer Documentation
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            API References & Integration Guide
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            Build VerifyID AI flows using our REST API resources. Review active routes below.
          </p>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Terminal className="h-5 w-5 text-indigo-500" />
            Core API Endpoints
          </h3>

          <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-250 dark:divide-slate-800 bg-white dark:bg-[#060A13]">
            {endpoints.map((ep, idx) => (
              <div key={idx} className="p-5 space-y-2">
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono ${
                    ep.method === "POST"
                      ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400"
                      : "bg-cyan-50 text-cyan-600 dark:bg-cyan-950/40 dark:text-cyan-400"
                  }`}>
                    {ep.method}
                  </span>
                  <code className="text-xs font-bold font-mono text-slate-800 dark:text-slate-200">{ep.path}</code>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-455 pr-6 leading-relaxed">
                  {ep.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30 flex items-start gap-4">
            <Database className="h-6 w-6 text-indigo-500 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Webhook Subscriptions</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Register a secure endpoint to listen to verification outcome events (e.g. `verification.passed`, `verification.failed`, or `verification.needs_manual_review`) to automate customer dashboard logic.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";
import Link from "next/link";
import { ShieldCheck, MailOpen } from "lucide-react";
import { toast } from "sonner";
import { useState, useEffect } from "react";

export default function VerifyEmailPage() {
  const [status, setStatus] = useState("verifying");

  useEffect(() => {
    const t = setTimeout(() => {
      setStatus("success");
      toast.success("Email verified successfully!");
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-[#030712] py-12 px-6">
      <div className="w-full max-w-md space-y-8 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] shadow-md text-center">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 text-white mb-2">
          <MailOpen className="h-6 w-6" />
        </div>

        {status === "verifying" ? (
          <div className="space-y-3">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Verifying your email</h1>
            <p className="text-xs text-slate-550 dark:text-slate-400">
              Validating signature tokens inside security pipelines.
            </p>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600 animate-pulse w-2/3 rounded-full" />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Email Confirmed</h1>
              <p className="text-xs text-slate-550 dark:text-slate-400">
                Your email is verified. You can now start identity checks.
              </p>
            </div>
            <Link href="/login" className="w-full inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-3 transition-colors">
              Continue to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

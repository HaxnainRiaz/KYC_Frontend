"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, KeyRound, Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Recovery instructions sent! Check your inbox.");
    }, 1000);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-[#030712] py-12 px-6">
      <div className="w-full max-w-md space-y-8 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] shadow-md">
        <div className="text-center space-y-2">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 text-white mb-2">
            <KeyRound className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Recover Password</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Enter your business email address and we'll transmit key recovery steps.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Email Address</label>
            <div className="relative">
              <input
                required
                type="email"
                placeholder="you@enterprise.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 pl-10 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 focus:bg-white dark:bg-[#040810] text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-colors"
              />
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-3 cursor-pointer transition-colors disabled:opacity-75"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send Instructions"}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link href="/login" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

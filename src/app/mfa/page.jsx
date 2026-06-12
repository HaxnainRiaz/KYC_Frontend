"use client";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";
import { useState, useEffect } from "react";
import { ShieldCheck, KeyRound, Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function MfaPage() {
  const router = useRouter();
  const { verifyOtp, error, clearError, loading, tempUser } = useAuthStore();
  const [code, setCode] = useState("");
  const [countdown, setCountdown] = useState(59);

  useEffect(() => {
    clearError();
    // Redirect if direct route accessed
    if (!tempUser) {
      router.replace("/login");
    }
  }, [tempUser, router, clearError]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleMfaSubmit = async (e) => {
    e.preventDefault();
    if (code.length !== 6) {
      toast.warning("Verification code must be exactly 6 digits.");
      return;
    }

    try {
      await verifyOtp(code);
      toast.success("MFA verified. Welcome to VerifyID AI.");
      router.push("/dashboard");
    } catch (err) {
      toast.error(err.message || "Invalid OTP code. Enter 123456 or 654321.");
    }
  };

  const handleResend = () => {
    setCountdown(59);
    toast.success("Verification code resent to registered email.");
  };

  if (!tempUser) return null;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-[#030712] py-12 px-6">
      <div className="w-full max-w-md space-y-8 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] shadow-md">
        <div className="text-center space-y-2">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 text-white mb-2">
            <KeyRound className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Verify Identity</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            A one-time passcode has been sent to <span className="font-semibold text-slate-855 dark:text-slate-200">{tempUser?.email}</span>.
          </p>
        </div>

        <form onSubmit={handleMfaSubmit} className="space-y-6">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400 text-xs font-medium border border-rose-100 dark:border-rose-900/50">
              {error}
            </div>
          )}

          <div className="space-y-2 text-center">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block text-left">
              6-Digit Security Code
            </label>
            <input
              required
              maxLength={6}
              type="text"
              pattern="[0-9]*"
              inputMode="numeric"
              placeholder="0 0 0 0 0 0"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 focus:bg-white dark:bg-[#040810] text-center font-bold text-xl tracking-[0.4em] text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-colors"
            />
            <span className="text-[10px] text-indigo-400 font-semibold block text-left">
              * Sandbox Hint: Enter 123456 or 654321 to pass.
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-3.5 cursor-pointer transition-colors disabled:opacity-75"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify Code"}
          </button>
        </form>

        <div className="flex items-center justify-between text-xs pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            disabled={countdown > 0}
            onClick={handleResend}
            className="flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-500 disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Resend OTP {countdown > 0 && `(${countdown}s)`}
          </button>
          <Link href="/login" className="text-slate-500 hover:underline">
            Use different account
          </Link>
        </div>
      </div>
    </div>
  );
}

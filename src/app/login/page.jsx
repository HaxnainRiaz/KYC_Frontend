"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { handleApiError } from "@/utils/apiErrorHandler";
import { Suspense, useState, useEffect } from "react";
import { ShieldCheck, Eye, EyeOff, Loader2, Sparkles, KeyRound, Server } from "lucide-react";
import { toast } from "sonner";

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isLoading } = useAuth();
  const [error, setError] = useState(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Read query flags like session expired
  const sessionExpired = searchParams.get("expired") === "true";

  useEffect(() => {
    if (sessionExpired) {
      toast.error("Your verification session has expired. Please sign in again.");
    }
  }, [sessionExpired]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const res = await login({ email, password });
    if (res.success) {
      toast.success("Successfully logged in.");
      router.push("/dashboard");
    } else {
      const msg = handleApiError(res.error);
      setError(msg);
      toast.error(msg);
    }
  };

  const fillQuickCredentials = (role) => {
    if (role === "admin") {
      setEmail("admin@verifyid.com");
      setPassword("password123");
    } else {
      setEmail("jane.doe@enterprise.com");
      setPassword("password123");
    }
    toast.info(`Filled ${role} demo credentials.`);
  };

  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-slate-50 dark:bg-[#030712]">
      {/* Left panel: Branding / Security claims */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-slate-950 p-12 text-slate-100 relative overflow-hidden border-r border-slate-900">
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/40 to-cyan-950/20" />
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[80px]" />

        <div className="relative z-10 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            VerifyID AI
          </span>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-900/50 text-indigo-300 text-xs font-semibold px-3 py-1 border border-indigo-900/40">
            <Sparkles className="h-3 w-3" />
            Compliance Dashboard v2.0
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
            Secure Digital Identity Verification Sandbox.
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            VerifyID parses identity credentials, extracts security details, matches portraits to face captures, and flags compliance risks inside a zero-knowledge ecosystem.
          </p>
        </div>

        <div className="relative z-10 text-xs text-slate-500 flex items-center justify-between border-t border-slate-900 pt-6">
          <span>SECURE PROTOCOL SHA-256</span>
          <span>COMPLIANCE REGULATED</span>
        </div>
      </div>

      {/* Right panel: Login forms */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12 relative">
        <div className="w-full max-w-md mx-auto space-y-8">
          <div className="space-y-2 text-center sm:text-left">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Welcome back
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Sign in to manage verification sessions.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-6">
            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400 text-xs font-medium border border-rose-100 dark:border-rose-900/50">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email Address</label>
              <input
                required
                type="email"
                placeholder="you@enterprise.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-white focus:bg-white dark:bg-[#060A13] text-sm text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Password</label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-10 rounded-xl border border-slate-250 dark:border-slate-800 bg-white focus:bg-white dark:bg-[#060A13] text-sm text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-450 hover:text-slate-650"
                  aria-label="Toggle password view"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" className="rounded border-slate-300 dark:border-slate-850 text-indigo-600 focus:ring-indigo-500" />
                <span>Remember this device</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-3.5 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors disabled:opacity-75"
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign In"}
            </button>
          </form>

          {/* Quick sandbox logins */}
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30 space-y-3">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Server className="h-3 w-3" /> Sandbox Developer Quick Logins
            </h4>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => fillQuickCredentials("user")}
                className="flex items-center gap-1 bg-white hover:bg-slate-50 border border-slate-200 dark:bg-slate-950 dark:hover:bg-slate-900 dark:border-slate-850 text-xs px-3 py-1.5 rounded-xl font-medium cursor-pointer"
              >
                Jane Doe (Applicant)
              </button>
              <button
                onClick={() => fillQuickCredentials("admin")}
                className="flex items-center gap-1 bg-white hover:bg-slate-50 border border-slate-200 dark:bg-slate-950 dark:hover:bg-slate-900 dark:border-slate-850 text-xs px-3 py-1.5 rounded-xl font-medium cursor-pointer"
              >
                Admin Review Console
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-500">
            Do not have an enterprise account?{" "}
            <Link href="/register" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 dark:bg-[#030712]" />}>
      <LoginPageContent />
    </Suspense>
  );
}

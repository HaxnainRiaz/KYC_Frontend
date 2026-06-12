"use client";
import AppShell from "@/components/layout/AppShell";
import { Settings, ShieldCheck, Moon, Sun, Lock, Bell } from "lucide-react";
import { useTheme } from "@/components/shared/ThemeProvider";
import { toast } from "sonner";
import { useState, useEffect } from "react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mfa, setMfa] = useState(true);

  useEffect(() => {
    setMounted(false); // client hydration safety
    setMounted(true);
  }, []);

  const handleMfaToggle = () => {
    setMfa(!mfa);
    toast.success(`Multi-Factor Authentication ${!mfa ? "enabled" : "disabled"}.`);
  };

  return (
    <AppShell>
      <div className="space-y-6 max-w-2xl">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">System Settings</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Manage platform alerts, biometrics parameters, and sandbox states.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 divide-y divide-slate-100 dark:divide-slate-800 space-y-6">
          {/* Theme setting */}
          {mounted && (
            <div className="flex items-center justify-between pb-6">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  {theme === "dark" ? <Moon className="h-4 w-4 text-indigo-500" /> : <Sun className="h-4 w-4 text-indigo-500" />}
                  Theme Mode
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Select application visual appearance.</p>
              </div>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="text-xs border border-slate-250 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 rounded-lg outline-none text-slate-800 dark:text-slate-200 font-medium"
              >
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
              </select>
            </div>
          )}

          {/* MFA Toggle */}
          <div className="flex items-center justify-between py-6">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-indigo-500" />
                Two-Factor Credentials
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Request 6-digit OTP verification upon logins.</p>
            </div>
            <button
              onClick={handleMfaToggle}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none ${
                mfa ? "bg-indigo-600" : "bg-slate-250 dark:bg-slate-800"
              }`}
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                mfa ? "translate-x-5" : "translate-x-0"
              }`} />
            </button>
          </div>

          {/* Biometric logs purging */}
          <div className="flex items-center justify-between pt-6">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-indigo-500" />
                Auto-Purge Biometrics
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Sandbox video feeds are processed locally and purges immediately.</p>
            </div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 px-2 py-1 rounded border border-emerald-100 dark:border-emerald-900/50 uppercase">
              Always Active
            </span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

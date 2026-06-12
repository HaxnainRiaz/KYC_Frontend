"use client";
import AppShell from "@/components/layout/AppShell";
import { useAuthStore } from "@/stores/auth.store";
import { User, Calendar, ShieldCheck, Mail } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuthStore();

  return (
    <AppShell>
      <div className="space-y-6 max-w-2xl">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profile Details</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Review personal attributes and registered account meta.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold">
              {user?.fullName?.charAt(0) || "U"}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user?.fullName || "Jane Doe"}</h3>
              <span className="text-xs text-slate-450 font-semibold px-2 py-0.5 bg-slate-50 dark:bg-slate-900 rounded border border-slate-100 dark:border-slate-850">
                User Role: {user?.role || "applicant"}
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-xs pt-4 border-t border-slate-150 dark:border-slate-800">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">FullName</span>
              <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
                <User className="h-4 w-4 text-slate-400" />
                <span>{user?.fullName}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email Address</span>
              <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
                <Mail className="h-4 w-4 text-slate-400" />
                <span>{user?.email}</span>
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Member Since</span>
              <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>January 2026</span>
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Biometrics Verified</span>
              <div className="flex items-center gap-2 font-semibold text-emerald-500">
                <ShieldCheck className="h-4 w-4" />
                <span>Enforced Sandbox</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

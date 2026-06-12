"use client";
import AppShell from "@/components/layout/AppShell";
import { adminService } from "@/services/admin.service";
import { useState, useEffect } from "react";
import { ShieldCheck, ShieldAlert, Cpu, Users, Eye, BarChart3, Clock, AlertTriangle, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Cell, PieChart, Pie } from "recharts";

export default function AdminOverviewPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await adminService.getAdminDashboard();
        if (res.success && res.data) {
          setStats(res.data);
        } else {
          toast.error("Failed to load analytics statistics.");
        }
      } catch (err) {
        toast.error("Failed to load analytics statistics.");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading || !stats) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <LoaderSpinner className="animate-spin text-indigo-650 h-8 w-8 mx-auto" />
          <p className="text-xs text-slate-500 mt-2 font-medium">Loading system metrics dashboard...</p>
        </div>
      </AppShell>
    );
  }

  const cards = [
    { label: "Total Verifications", value: stats.totalVerifications, icon: ShieldCheck, color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400" },
    { label: "Pending Reviews", value: stats.pendingReviews, icon: AlertTriangle, color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400" },
    { label: "Liveness Failures", value: stats.livenessFailures, icon: ShieldAlert, color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-400" },
    { label: "Avg Process Time", value: stats.averageProcessingTime, icon: Clock, color: "text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40 dark:text-cyan-400" }
  ];

  const PIE_COLORS = ["#E11D48", "#4F46E5", "#F59E0B"];

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Operations Control</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Real-time monitoring of document scans, facial comparisons, and AI model performance.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-450">Active AI Engines online</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, idx) => {
            const Icon = c.icon;
            return (
              <div key={idx} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] flex items-center justify-between shadow-sm">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{c.label}</span>
                  <span className="text-2xl font-extrabold text-slate-950 dark:text-white leading-none">{c.value}</span>
                </div>
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${c.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Charts Row */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Main Area Chart */}
          <div className="lg:col-span-8 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-slate-450 uppercase tracking-widest">Verification Outcomes over 7 days</h3>
            <div className="h-72 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.verificationsOverview} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-850" />
                  <XAxis dataKey="date" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip />
                  <Area type="monotone" dataKey="verified" stroke="#4F46E5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorVal)" name="Verified" />
                  <Area type="monotone" dataKey="rejected" stroke="#E11D48" strokeWidth={1.5} fill="transparent" name="Rejected" />
                  <Area type="monotone" dataKey="review" stroke="#F59E0B" strokeWidth={1.5} fill="transparent" name="Manual Review" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Breakdown Pie Chart */}
          <div className="lg:col-span-4 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4 shadow-sm flex flex-col justify-between">
            <h3 className="text-xs font-bold text-slate-450 uppercase tracking-widest">Failure Causes Distribution</h3>
            <div className="h-48 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.failureReasons}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {stats.failureReasons.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-slate-900 dark:text-white">{stats.livenessFailures + stats.faceMismatchCases}</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase">Alert Logs</span>
              </div>
            </div>
            <div className="space-y-2 text-xs font-semibold">
              {stats.failureReasons.map((reason, idx) => (
                <div key={idx} className="flex justify-between items-center text-slate-600 dark:text-slate-350">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: PIE_COLORS[idx] }} />
                    <span>{reason.name}</span>
                  </div>
                  <span>{reason.value} cases</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Confidence scores distribution */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4 shadow-sm">
          <h3 className="text-xs font-bold text-slate-450 uppercase tracking-widest">Biometric Confidence score distributions</h3>
          <div className="h-60 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.accuracyDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-850" />
                <XAxis dataKey="score" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip />
                <Bar dataKey="count" fill="#06B6D4" radius={[6, 6, 0, 0]} name="Sessions Count">
                  {stats.accuracyDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? "#4F46E5" : "#06B6D4"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

// Inline Loader Icon
function LoaderSpinner({ className, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={className}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

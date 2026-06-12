"use client";
import AppShell from "@/components/layout/AppShell";
import { adminService } from "@/services/admin.service";
import { useState, useEffect } from "react";
import { Cpu, CheckCircle2, LineChart, ShieldCheck, Activity, Loader2 } from "lucide-react";
import { ResponsiveContainer, LineChart as ReLineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Cell } from "recharts";

export default function AdminModelMonitoringPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await adminService.getModelMonitoring();
        if (res.success && res.data) {
          setData(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading || !data) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <Loader2 className="animate-spin text-indigo-650 h-8 w-8 mx-auto" />
          <p className="text-xs text-slate-500 mt-2 font-medium">Loading model metrics...</p>
        </div>
      </AppShell>
    );
  }

  const { modelMetrics, accuracyHistory } = data;

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Model Monitoring</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Review computer vision classification thresholds and face similarity parameters.
            </p>
          </div>
        </div>

        {/* Model summary cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {modelMetrics.map((m, idx) => (
            <div key={idx} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{m.name}</span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{m.val}</h4>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">Status:</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                  m.status === "Optimal"
                    ? "text-emerald-700 bg-emerald-50 border-emerald-100"
                    : "text-amber-700 bg-amber-50 border-amber-100"
                }`}>
                  {m.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* History Chart */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] space-y-4 shadow-sm">
          <h3 className="text-xs font-bold text-slate-455 uppercase tracking-widest">Accuracy validation History (past 5 weeks)</h3>
          <div className="h-72 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <ReLineChart data={accuracyHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-850" />
                <XAxis dataKey="name" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" domain={[0.8, 1]} />
                <Tooltip />
                <Line type="monotone" dataKey="face" stroke="#4F46E5" strokeWidth={2.5} name="Face Match Classifier" />
                <Line type="monotone" dataKey="liveness" stroke="#06B6D4" strokeWidth={2} name="Liveness Classifier" />
                <Line type="monotone" dataKey="ocr" stroke="#F59E0B" strokeWidth={1.5} name="OCR Parser Classifier" />
              </ReLineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

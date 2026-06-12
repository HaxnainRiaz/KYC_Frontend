"use client";
import AppShell from "@/components/layout/AppShell";
import { adminService } from "@/services/admin.service";
import { useState, useEffect } from "react";
import { ShieldCheck, Calendar, Layers, ShieldAlert, CheckCircle2, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await adminService.getAuditLogs();
        if (res.success && res.data) {
          setLogs(res.data);
        } else {
          toast.error("Failed to load audit logs.");
        }
      } catch (err) {
        toast.error("Failed to load audit logs.");
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const getLogBadge = (status) => {
    switch (status) {
      case "SUCCESS":
        return "text-emerald-700 bg-emerald-50 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-450";
      case "FAILED":
        return "text-rose-700 bg-rose-50 border-rose-100 dark:bg-rose-950/20 dark:text-rose-450";
      default:
        return "text-amber-700 bg-amber-50 border-amber-100 dark:bg-amber-950/20 dark:text-amber-450";
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Compliance Audit Logs</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Immutable logs tracking logins, document uploads, API triggers, and manual overrides.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 overflow-hidden">
          {loading ? (
            <p className="text-xs text-slate-500 font-semibold text-center py-6">Loading audit trails...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold">
                    <th className="pb-3 font-semibold">Log Action</th>
                    <th className="pb-3 font-semibold">User</th>
                    <th className="pb-3 font-semibold">IP Address</th>
                    <th className="pb-3 font-semibold">Date & Time</th>
                    <th className="pb-3 font-semibold text-right">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {logs.map((log) => (
                    <tr key={log.id} className="text-slate-655 dark:text-slate-300">
                      <td className="py-3.5">
                        <div className="font-semibold text-slate-905 dark:text-white">{log.action.replace("_", " ")}</div>
                        <div className="text-[10px] text-slate-450 mt-0.5">{log.details}</div>
                      </td>
                      <td className="py-3.5 font-medium">{log.user}</td>
                      <td className="py-3.5 font-mono">{log.ipAddress}</td>
                      <td className="py-3.5 flex items-center gap-1.5 py-4">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="py-3.5 text-right">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getLogBadge(log.status?.toUpperCase() || "UNKNOWN")}`}>
                          {log.status?.toUpperCase() || "UNKNOWN"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

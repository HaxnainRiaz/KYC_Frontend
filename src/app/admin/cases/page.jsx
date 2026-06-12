"use client";
import AppShell from "@/components/layout/AppShell";
import { adminService } from "@/services/admin.service";
import { useState, useEffect } from "react";
import { ShieldAlert, Calendar, AlertTriangle, AlertOctagon, User, Search, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function AdminCasesPage() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const res = await adminService.getCases();
        if (res.success && res.data) {
          setCases(res.data);
        } else {
          toast.error("Failed to load review cases.");
        }
      } catch (err) {
        toast.error("Failed to load review cases.");
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "approved":
        return "text-emerald-700 bg-emerald-50 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400";
      case "rejected":
        return "text-rose-700 bg-rose-50 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400";
      default:
        return "text-amber-700 bg-amber-50 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400";
    }
  };

  const filteredCases = cases.filter((c) => {
    const userName = c.userName || c.user?.fullName || "Unknown";
    const email = c.email || c.user?.email || "Unknown";
    const matchesSearch = userName.toLowerCase().includes(search.toLowerCase()) || email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldAlert className="h-6 w-6 text-amber-500" />
              Manual Review Queue
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Review borderline KYC validation scores and override biometric decisions.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2.5 pl-10 rounded-xl border border-slate-250 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-650 transition-colors"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          </div>

          <div className="flex items-center gap-2 text-xs w-full sm:w-auto">
            <span className="font-semibold text-slate-400 block shrink-0">Filter Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full sm:w-36 border border-slate-250 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-xl outline-none text-slate-800 dark:text-slate-200 font-medium"
            >
              <option value="all">All Cases</option>
              <option value="pending">Pending Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* List Table */}
        <div className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 overflow-hidden">
          {loading ? (
            <p className="text-xs text-slate-500 font-semibold text-center py-6">Loading manual review queue cases...</p>
          ) : filteredCases.length === 0 ? (
            <p className="text-xs text-slate-500 font-semibold text-center py-6">No cases match the query criteria.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold">
                    <th className="pb-3 font-semibold">Applicant Name</th>
                    <th className="pb-3 font-semibold">Flags</th>
                    <th className="pb-3 font-semibold">Similarity</th>
                    <th className="pb-3 font-semibold">Liveness</th>
                    <th className="pb-3 font-semibold">Submission Date</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredCases.map((c) => (
                    <tr key={c.id} className="text-slate-650 dark:text-slate-300">
                      <td className="py-3.5">
                        <div className="font-semibold text-slate-900 dark:text-white leading-normal">{c.userName || c.user?.fullName || "Unknown"}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{c.email || c.user?.email || "Unknown"}</div>
                      </td>
                      <td className="py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {c.riskFlags && c.riskFlags.slice(0, 2).map((fl, flIdx) => (
                            <span key={flIdx} className="px-2 py-0.5 rounded-lg border border-rose-100 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-[9px] font-semibold">
                              {fl}
                            </span>
                          ))}
                          {c.riskFlags && c.riskFlags.length > 2 && (
                            <span className="text-[9px] text-slate-400 font-bold">+{c.riskFlags.length - 2} more</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 font-bold">{Math.round(c.faceSimilarityScore * 100)}%</td>
                      <td className="py-3.5 font-bold">{Math.round(c.livenessScore * 100)}%</td>
                      <td className="py-3.5 flex items-center gap-1.5 py-4">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {new Date(c.submittedAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getStatusBadge(c.status)}`}>
                          {c.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3.5 text-right font-semibold">
                        <Link href={`/admin/cases/${c._id || c.id}`} className="inline-flex items-center gap-1 text-indigo-650 dark:text-indigo-400 hover:underline">
                          Run Review
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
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

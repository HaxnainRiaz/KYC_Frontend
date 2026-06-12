"use client";
import AppShell from "@/components/layout/AppShell";
import { Settings, ShieldCheck, Lock, Sliders, Cpu, Save } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function AdminSettingsPage() {
  const [similarityThreshold, setSimilarityThreshold] = useState(80);
  const [livenessThreshold, setLivenessThreshold] = useState(75);
  const [saving, setSaving] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Classification parameters updated successfully.");
    }, 800);
  };

  return (
    <AppShell>
      <div className="space-y-6 max-w-2xl">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Operator Console Settings</h1>
            <p className="text-xs text-slate-550 dark:text-slate-400 mt-0.5">
              Tweak confidence values and adjust automation pipelines.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 divide-y divide-slate-100 dark:divide-slate-800 space-y-6">
          
          {/* Threshold slider 1 */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-905 dark:text-white flex items-center gap-1.5">
                <Sliders className="h-4 w-4 text-indigo-500" /> Face Similarity Threshold
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Borderline scores route verification to manual review.</p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <input
                type="range"
                min="50"
                max="95"
                value={similarityThreshold}
                onChange={(e) => setSimilarityThreshold(e.target.value)}
                className="w-full sm:w-36 accent-indigo-600"
              />
              <span className="text-xs font-bold font-mono text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 rounded-lg shrink-0">
                {similarityThreshold}%
              </span>
            </div>
          </div>

          {/* Threshold slider 2 */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-6 gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-905 dark:text-white flex items-center gap-1.5">
                <Cpu className="h-4 w-4 text-indigo-500" /> Liveness Score Threshold
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Min challenge confidence score needed to bypass override queues.</p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <input
                type="range"
                min="50"
                max="95"
                value={livenessThreshold}
                onChange={(e) => setLivenessThreshold(e.target.value)}
                className="w-full sm:w-36 accent-indigo-600"
              />
              <span className="text-xs font-bold font-mono text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 rounded-lg shrink-0">
                {livenessThreshold}%
              </span>
            </div>
          </div>

          {/* Biometric consent settings */}
          <div className="flex items-center justify-between py-6">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-905 dark:text-white flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-indigo-500" /> GDPR Consent Logs Audit
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Retain consent acceptance records for compliance auditing.</p>
            </div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 px-2.5 py-1 rounded border border-emerald-100 dark:border-emerald-900/50 uppercase">
              Compliance ON
            </span>
          </div>

          <div className="pt-6 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white font-semibold text-xs px-5 py-3 cursor-pointer shadow-md transition-colors disabled:opacity-70"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving changes..." : "Save Configuration"}
            </button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}

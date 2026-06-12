"use client";
import AppShell from "@/components/layout/AppShell";
import { HelpCircle, FileQuestion, MessageSquare, PhoneCall } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function SupportPage() {
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Support ticket created! We will email you back within 2 hours.");
      setMsg("");
    }, 1000);
  };

  return (
    <AppShell>
      <div className="space-y-6 max-w-2xl">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Compliance Support Desk</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Get assistance with camera settings, ID quality guidelines, and manual approvals.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileQuestion className="h-4.5 w-4.5 text-indigo-500" />
              Onboarding Guidelines
            </h3>
            <ul className="space-y-2 text-xs text-slate-550 dark:text-slate-350 list-disc pl-4 leading-relaxed">
              <li>WebRTC camera requires active permission. Please accept the browser dialog.</li>
              <li>ID uploads must be fully visible within bounds, bright, and not blurred.</li>
              <li>Liveness video challenges are timed. Do not look away during capturing.</li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-indigo-500" />
              Open Support Ticket
            </h3>
            <textarea
              required
              rows={3}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Explain what camera issues or OCR reading mismatch errors you are encountering..."
              className="w-full px-3 py-2 text-xs border border-slate-250 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 rounded-xl outline-none focus:border-indigo-600 transition-colors resize-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-505 text-white font-semibold text-xs py-2.5 rounded-xl cursor-pointer transition-colors disabled:opacity-70"
            >
              {loading ? "Transmitting..." : "Submit ticket"}
            </button>
          </form>
        </div>
      </div>
    </AppShell>
  );
}

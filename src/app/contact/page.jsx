"use client";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Demo request submitted! An engineer will reach out shortly.");
      e.target.reset();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] py-16 px-6">
      <div className="max-w-xl mx-auto space-y-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 font-semibold transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Request a Demo
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Let us show you how to customize liveness challenges, configure risk parameters, and connect the verify pipeline.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A13] shadow-md space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Full Name</label>
            <input required type="text" placeholder="John Miller" className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 focus:bg-white dark:bg-[#040810] text-sm text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-colors" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Business Email</label>
            <input required type="email" placeholder="john.miller@fintech.io" className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 focus:bg-white dark:bg-[#040810] text-sm text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-colors" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Estimated Monthly Verifications</label>
            <select className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 focus:bg-white dark:bg-[#040810] text-sm text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-colors">
              <option>&lt; 1,000 / month</option>
              <option>1,000 - 10,000 / month</option>
              <option>10,000 - 50,000 / month</option>
              <option>50,000+ / month</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Additional requirements</label>
            <textarea rows={3} placeholder="Tell us about your project..." className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 focus:bg-white dark:bg-[#040810] text-sm text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-colors resize-none" />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-3.5 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors disabled:opacity-75"
          >
            {loading ? "Sending..." : "Submit Demo Request"}
            {!loading && <Send className="h-4 w-4" />}
          </button>
        </form>
      </div>
    </div>
  );
}

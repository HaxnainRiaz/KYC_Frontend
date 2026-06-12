"use client";
import { AlertCircle, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function ErrorState({
  title = "An error occurred",
  message = "We encountered a temporary technical problem. Please try again or contact support if the issue persists.",
  errorCode,
  actionLabel = "Retry Action",
  onAction,
  icon: Icon = AlertCircle
}) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center rounded-2xl bg-white border border-slate-200 dark:bg-[#090D16] dark:border-slate-800 shadow-sm max-w-md mx-auto">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
        {message}
      </p>

      {errorCode && (
        <span className="mt-2 text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-400 px-2 py-0.5 rounded uppercase tracking-wider">
          Code: {errorCode}
        </span>
      )}

      <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full">
        {onAction && (
          <button
            onClick={onAction}
            className="flex-1 justify-center rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-4 py-2.5 cursor-pointer shadow-sm shadow-indigo-600/10 transition-colors"
          >
            {actionLabel}
          </button>
        )}
        <Link
          href="/support"
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold text-sm px-4 py-2.5 transition-colors"
        >
          <HelpCircle className="h-4 w-4" />
          Contact Support
        </Link>
      </div>
    </div>
  );
}

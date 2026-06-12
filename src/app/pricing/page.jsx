"use client";
import Link from "next/link";
import { ArrowLeft, Check, Sparkles } from "lucide-react";

export default function PricingPage() {
  const tiers = [
    { name: "Sandbox", price: "$0", desc: "For developers testing liveness flows in staging environments.", features: ["100 Mock verifications / mo", "Standard WebRTC camera template", "Mock OCR previews", "Community Support"] },
    { name: "Growth", price: "$149", desc: "For startups needing automated KYC validations.", features: ["1,500 Real verifications / mo", "Active liveness checks", "Passport & License OCR", "Webhooks integrations", "Zustand configuration", "Email Support"], primary: true },
    { name: "Enterprise", price: "Custom", desc: "For high-volume fintech and regulated banks.", features: ["Unlimited verifications", "Face similarity match score details", "Custom overlays and guides", "Admin decision workspace Console", "24/7 SLA uptime guarantee", "Dedicated Compliance Engineer"] }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] py-16 px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 font-semibold transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            Scale from developer sandbox testing to enterprise-grade verification.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((t, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 border backdrop-blur-sm relative flex flex-col justify-between ${
                t.primary
                  ? "bg-white dark:bg-[#090D18] border-indigo-500 shadow-xl scale-105"
                  : "bg-white/65 dark:bg-[#060A13] border-slate-200 dark:border-slate-800"
              }`}
            >
              {t.primary && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-indigo-600 text-white font-bold text-[10px] uppercase tracking-wider px-3.5 py-1">
                  <Sparkles className="h-3 w-3" />
                  Most Popular
                </span>
              )}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.desc}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-950 dark:text-white">{t.price}</span>
                  {t.price !== "Custom" && <span className="text-xs text-slate-450">/month</span>}
                </div>
                <div className="h-[1px] bg-slate-100 dark:bg-slate-800 my-6" />
                <ul className="space-y-3">
                  {t.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-350">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href="/register"
                  className={`w-full inline-flex items-center justify-center rounded-xl py-3 text-xs font-semibold shadow-sm transition-colors ${
                    t.primary
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/10"
                      : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                  }`}
                >
                  Start Integration
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

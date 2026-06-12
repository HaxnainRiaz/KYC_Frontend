"use client";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Cpu, HardDrive, Search, CheckCircle2 } from "lucide-react";

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] py-16 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 font-semibold transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-xs font-semibold px-3 py-1">
            <Cpu className="h-3.5 w-3.5" />
            Core Technology
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Biometric Intelligence Platform
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
            VerifyID AI delivers enterprise identity checks by merging computer vision, active liveness challenges, and deep optical character recognition.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 border-t border-slate-200 dark:border-slate-800 pt-12">
          {[
            { title: "Active & Passive Liveness", desc: "Our WebRTC interface requests micro-interactions (e.g. blinks, gaze rotation) combined with neural nets reading lighting contrast, rendering spoof attacks and video playback injections useless." },
            { title: "High-Accuracy Document OCR", desc: "Supports passports and licenses worldwide. Auto-aligns borders, extracts text structures, checks document expiration dates, and validates checksum codes." },
            { title: "Forensic Face Matcher", desc: "Cross-checks cropped biometric images from government security documents against high-definition selfie frames, matching face coordinates under extreme lighting differences." },
            { title: "Smart Escalation Queue", desc: "Borderline scores trigger manual reviews, sending sessions to compliance workspaces containing forensic data, flags, and system trails." }
          ].map((feat, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{feat.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

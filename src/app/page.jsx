"use client";
import Link from "next/link";
import { ShieldCheck, ArrowRight, UploadCloud, Video, Sparkles, UserCheck, Cpu, Code2, Lock, BookOpen, ExternalLink, Moon, Sun, Layers, Database, FileText, ShieldAlert, LineChart } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "@/components/shared/ThemeProvider";
import { toast } from "sonner";

export default function LandingPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const steps = [
    { title: "Document Upload", desc: "Drag & drop passport, driver's license or state ID card", icon: UploadCloud, color: "from-indigo-500 to-indigo-600" },
    { title: "Liveness Check", desc: "Record guided selfie video executing randomized liveness challenges", icon: Video, color: "from-cyan-500 to-cyan-600" },
    { title: "Biometric Matching", desc: "Facial similarity algorithm matches selfie to ID portrait", icon: Sparkles, color: "from-indigo-500 to-cyan-500" },
    { title: "Onboarding Decision", desc: "Instant KYC validation status or automatic manual review queue routing", icon: UserCheck, color: "from-emerald-500 to-emerald-600" }
  ];

  const trustBadges = [
    "Secure Upload (TLS 1.3)",
    "AES-256 Encrypted Storage",
    "Active/Passive Liveness",
    "Human-in-the-Loop Backup",
    "SOC2 compliant logs"
  ];

  const codeSnippet = `const VerifyID = require('verifyid-sdk');
const client = new VerifyID.Client({ apiKey: 'sk_live_vfd56...' });

// Initialize verification session
const session = await client.verifications.create({
  user_id: 'usr_8892110',
  require_liveness: true,
  allowed_documents: ['passport', 'driver_license'],
  callback_url: 'https://api.yourdomain.com/v1/webhook'
});

console.log('Verification URL created:', session.url);`;

  const faqs = [
    { q: "How does liveness detection work?", a: "VerifyID AI uses WebRTC to capture a short video selfie. During capture, the system triggers randomized challenges (e.g. blinking, looking sideways) to confirm the presence of a real user rather than a static image or a video replay." },
    { q: "What documents are supported?", a: "We support over 150 government-issued identity documents globally, including passports, driver's licenses, national ID cards, and residence permits." },
    { q: "Is user biometric data stored securely?", a: "Yes. All uploads are encrypted in transit and at rest using AES-256 standards. Our sandbox environment runs purely in memory, instantly purging biometric data frames once session verification completes." },
    { q: "Can we review failed checks manually?", a: "Yes, our product includes a forensic-level Admin review panel where compliance managers can compare extraction metrics, review the captured frames side-by-side, and approve/reject cases." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#030712] dark:text-slate-100 transition-colors duration-300">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-900/80 dark:bg-[#030712]/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-slate-900 to-indigo-900 bg-clip-text text-transparent dark:from-white dark:to-slate-400">
              VerifyID AI
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link href="/features" className="hover:text-indigo-600 transition-colors">Features</Link>
            <Link href="/security" className="hover:text-indigo-600 transition-colors">Security</Link>
            <Link href="/pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link>
            <Link href="/docs" className="hover:text-indigo-600 transition-colors">Developers</Link>
            <Link href="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            )}
            <Link
              href="/login"
              className="text-sm font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 shadow-sm shadow-indigo-600/10 transition-colors"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-24">
        {/* Neon Backdrop Glow */}
        <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[1000px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/10 to-cyan-500/10 blur-[80px]" />

        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-900/30 dark:bg-indigo-950/20 dark:text-indigo-400">
              <Sparkles className="h-3.5 w-3.5" />
              Next-Gen Liveness Matching Engine
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-slate-950 dark:text-white leading-[1.1]">
              AI-Powered Identity Verification for
              <span className="block bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Secure Digital Onboarding
              </span>
            </h1>

            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Verify users through document upload, selfie video liveness detection, and face similarity matching in one secure workflow. Complete compliance validation in seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3.5 shadow-md shadow-indigo-600/15 transition-all hover:translate-y-[-1px]"
              >
                Start Verification
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/docs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold px-6 py-3.5 transition-all hover:translate-y-[-1px]"
              >
                View Sandbox API
                <Code2 className="h-5 w-5" />
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center lg:text-left mb-4">
                Enterprise Standards Enabled
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3 justify-center lg:justify-start text-xs text-slate-500 dark:text-slate-400">
                {trustBadges.map((badge, idx) => (
                  <span key={idx} className="flex items-center gap-1.5 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Stepper Visual Graphic */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-cyan-500 rounded-3xl opacity-10 blur-xl" />
            <div className="relative rounded-3xl border border-slate-200 bg-white/60 dark:border-slate-850 dark:bg-[#090D16]/60 p-6 backdrop-blur-md shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-indigo-500" />
                  <span className="text-sm font-bold text-slate-850 dark:text-slate-100">AI Verification Pipeline</span>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <div className="space-y-4">
                {steps.map((st, idx) => {
                  const Icon = st.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 p-3 rounded-2xl border border-slate-100 bg-white hover:border-indigo-100 dark:border-slate-800 dark:bg-[#040810] dark:hover:border-slate-700 transition-colors">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${st.color} text-white`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs text-slate-400 font-semibold block">STEP 0{idx + 1}</span>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{st.title}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{st.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-[#050914] relative">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Enterprise Features</h2>
            <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white sm:text-4xl">
              Compliance-ready stack for regulated businesses
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Integrate biometrics and optical character recognition inside your product workflows with compliance verification.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Document OCR", desc: "Automated reading and extraction of fields like name, document number, birthdate from ID images.", icon: FileText },
              { title: "Face Extraction", desc: "AI locates and crops biometric portrait image from document security fields for similarity matching.", icon: UserCheck },
              { title: "Liveness Check", desc: "Randomized gesture prompt overlays (e.g. blinking) filter spoof attempts or static photo feed tricks.", icon: Video },
              { title: "Similarity Scoring", desc: "Deep neural matching algorithm rates facial landmarks similarity between document photo and selfie video.", icon: Sparkles },
              { title: "Case Console", desc: "Manage manual review overrides on borderline confidence scores with detailed forensic logs.", icon: ShieldAlert },
              { title: "Audit Trails", desc: "Trace every event, upload attempt, admin override, and status change in compliance-ready system trails.", icon: Layers },
              { title: "Model Monitoring", desc: "Track confidence rate metrics, success distributions, and model variance changes inside charts dashboards.", icon: LineChart },
              { title: "Encrypted Storage", desc: "Signed session credentials secure document streams and video buffers, running zero-data storage flows.", icon: Lock }
            ].map((f, idx) => {
              const Icon = f.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white dark:border-slate-800/80 dark:bg-[#070B16] dark:hover:bg-[#090D18] hover:shadow-lg transition-all duration-200">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-base font-bold text-slate-990 dark:text-white">{f.title}</h4>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Developer API Preview */}
      <section className="py-20 border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-[#030712]">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">Developer Hub</h2>
            <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white leading-tight">
              Developer-First API Integrations
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Launch modular identity verifications. Initialize a session on your backend and inject our customizable WebRTC liveness capture iframe or redirect in less than 10 lines of code.
            </p>
            <div className="space-y-4 text-sm font-medium">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-indigo-500" />
                <Link href="/docs" className="text-indigo-600 dark:text-indigo-400 hover:underline">Read API References</Link>
              </div>
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-indigo-500" />
                <span className="text-slate-500 dark:text-slate-400">Webhooks support for all pipeline state triggers</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="absolute inset-0 bg-indigo-500/10 rounded-2xl blur-xl" />
            <div className="relative rounded-2xl border border-slate-800 bg-slate-950 p-6 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  <span className="h-3 w-3 rounded-full bg-amber-500" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[10px] font-mono text-slate-500">verify_session.js</span>
              </div>
              <pre className="overflow-x-auto text-xs text-indigo-300 font-mono leading-relaxed">
                <code>{codeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-[#050914]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Help Center</h2>
            <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white">Frequently Asked Questions</h3>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-5">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between font-semibold text-slate-900 dark:text-white text-left cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="ml-6 flex-shrink-0 text-slate-400">
                    {activeFaq === idx ? "−" : "+"}
                  </span>
                </button>
                {activeFaq === idx && (
                  <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed pr-8">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden py-20 bg-slate-950 text-white">
        <div className="absolute top-0 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[80px]" />

        <div className="mx-auto max-w-4xl px-6 text-center space-y-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-white to-slate-350 bg-clip-text text-transparent">
            Ready to secure your onboarding flow?
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Integrate our sandbox simulator flow, review test outcomes, and secure your digital onboarding.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 transition-colors"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-850 px-6 py-3.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Request Enterprise Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-[#030712] py-12 text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-indigo-500" />
            <span className="font-bold text-slate-900 dark:text-white">VerifyID AI</span>
            <span>&copy; {new Date().getFullYear()} VerifyID Inc. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
            <Link href="/terms" className="hover:text-indigo-600">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-indigo-600">Privacy Policy</Link>
            <Link href="/security" className="hover:text-indigo-600">Security Info</Link>
            <Link href="/docs" className="hover:text-indigo-600">Developer SDK</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

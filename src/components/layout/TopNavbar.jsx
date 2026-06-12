"use client";
import { useUiStore } from "@/stores/ui.store";
import { useVerificationStore } from "@/stores/verification.store";
import { useAuthStore } from "@/stores/auth.store";
import { Menu, Sun, Moon, Bell, ChevronDown, Check, AlertTriangle, AlertOctagon } from "lucide-react";
import { useTheme } from "@/components/shared/ThemeProvider";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

export default function TopNavbar() {
  const { toggleSidebar } = useUiStore();
  const { theme, setTheme } = useTheme();
  const { targetOutcome, setTargetOutcome } = useVerificationStore();
  const { user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOutcomeChange = (val) => {
    setTargetOutcome(val);
    toast.info(`Mock outcome simulator changed to: ${val.toUpperCase()}`);
  };

  const getOutcomeBadge = () => {
    switch (targetOutcome) {
      case "verified":
        return {
          label: "Simulating: Verified",
          color: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/50",
          icon: Check
        };
      case "rejected":
        return {
          label: "Simulating: Reject Check",
          color: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/50",
          icon: AlertOctagon
        };
      case "manual_review":
        return {
          label: "Simulating: Manual Review",
          color: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50",
          icon: AlertTriangle
        };
      default:
        return {
          label: "Outcome: Auto",
          color: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
          icon: Check
        };
    }
  };

  const Badge = getOutcomeBadge();
  const BadgeIcon = Badge.icon;

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 dark:border-slate-800 dark:bg-[#090D16]/80">
      {/* Left side: toggle and title */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-2 hover:bg-slate-100 text-slate-600 lg:hidden dark:hover:bg-slate-800 dark:text-slate-400"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2">
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30 dark:text-indigo-400 px-2.5 py-1 rounded-full border border-indigo-100 dark:border-indigo-900/50">
            Enterprise Sandbox
          </span>
        </div>
      </div>

      {/* Right side: controls */}
      <div className="flex items-center gap-4">
        {/* Outcome Simulator dropdown - great for user review! */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium cursor-pointer transition-all ${Badge.color}`}>
              <BadgeIcon className="h-3.5 w-3.5" />
              <span>{Badge.label}</span>
              <ChevronDown className="h-3 w-3 opacity-60" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl p-1.5 shadow-xl border border-slate-100 dark:border-slate-800">
            <DropdownMenuLabel className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-2">
              Select Biometric Outcome
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => handleOutcomeChange("verified")}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs cursor-pointer text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
            >
              <span>Auto-Pass (Verified)</span>
              {targetOutcome === "verified" && <Check className="h-4 w-4" />}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleOutcomeChange("rejected")}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs cursor-pointer text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              <span>Auto-Fail (Rejected)</span>
              {targetOutcome === "rejected" && <Check className="h-4 w-4" />}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleOutcomeChange("manual_review")}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs cursor-pointer text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30"
            >
              <span>Manual Review Queue</span>
              {targetOutcome === "manual_review" && <Check className="h-4 w-4" />}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme toggler */}
        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-xl p-2 hover:bg-slate-100 text-slate-600 dark:hover:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-800 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        )}

        {/* Notification Bell */}
        <button
          onClick={() => toast.info("No new security alerts.")}
          className="relative rounded-xl p-2 hover:bg-slate-100 text-slate-600 dark:hover:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-800 transition-colors"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-600" />
        </button>

        <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800" />

        {/* User initials */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-500 text-white font-bold text-xs flex items-center justify-center border border-white dark:border-slate-900 shadow-sm shadow-indigo-500/25">
            {user?.fullName?.charAt(0) || "U"}
          </div>
          <span className="hidden md:inline text-xs font-semibold text-slate-700 dark:text-slate-300">
            {user?.fullName || "Guest"}
          </span>
        </div>
      </div>
    </header>
  );
}

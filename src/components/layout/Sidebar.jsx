"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";
import { useUiStore } from "@/stores/ui.store";
import {
  LayoutDashboard,
  ShieldCheck,
  History,
  FileText,
  User,
  Settings,
  HelpCircle,
  LogOut,
  Users,
  Layers,
  LineChart,
  ShieldAlert,
  X,
  Compass
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { sidebarOpen, setSidebarOpen } = useUiStore();

  const isAdmin = user?.role === "admin";

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const userMenuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Start Verification", href: "/verification/start", icon: ShieldCheck },
    { name: "Verification History", href: "/verifications", icon: History },
    { name: "Documents", href: "/documents", icon: FileText },
    { name: "Profile", href: "/profile", icon: User },
    { name: "Settings", href: "/settings", icon: Settings },
    { name: "Support", href: "/support", icon: HelpCircle }
  ];

  const adminMenuItems = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Manual Review Queue", href: "/admin/cases", icon: ShieldAlert },
    { name: "Users Database", href: "/admin/users", icon: Users },
    { name: "Document Vault", href: "/admin/documents", icon: FileText },
    { name: "Model Monitoring", href: "/admin/model-monitoring", icon: LineChart },
    { name: "Audit Logs", href: "/admin/audit-logs", icon: Layers },
    { name: "System Settings", href: "/admin/settings", icon: Settings }
  ];

  const menuItems = isAdmin ? adminMenuItems : userMenuItems;

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-50 flex w-72 flex-col bg-slate-950 text-slate-100 border-r border-slate-900 transition-transform duration-300 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-900">
          <Link href="/" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                VerifyID AI
              </span>
              <span className="block text-[10px] text-indigo-400 font-semibold uppercase tracking-wider leading-none">
                {isAdmin ? "Admin Console" : "Enterprise"}
              </span>
            </div>
          </Link>
          <button
            className="rounded-lg p-1.5 hover:bg-slate-900 text-slate-400 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* User Card */}
        <div className="p-4 mx-3 my-4 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-900">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-slate-800 flex items-center justify-center font-bold text-indigo-400 border border-slate-700">
              {user?.fullName?.charAt(0) || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.fullName || "Guest User"}</p>
              <p className="text-[11px] text-slate-400 truncate">{user?.email || "not-logged-in"}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 px-4 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                )}
              >
                <Icon className={cn("h-5 w-5 transition-transform duration-200 group-hover:scale-105", isActive ? "text-white" : "text-slate-400 group-hover:text-white")} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-900 space-y-2">
          {isAdmin && (
            <Link
              href="/dashboard"
              className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-xs font-semibold bg-indigo-950/40 text-indigo-300 hover:bg-indigo-900/40 transition-colors border border-indigo-900/50"
            >
              <Compass className="h-4 w-4" />
              Applicant Portal
            </Link>
          )}
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-rose-400 hover:bg-rose-950/20 hover:text-rose-300 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

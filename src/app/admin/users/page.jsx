"use client";
import AppShell from "@/components/layout/AppShell";
import { Users, Calendar, ShieldCheck, Mail, ShieldAlert } from "lucide-react";
import { MOCK_USER } from "@/constants/mockData";

export default function AdminUsersPage() {
  const usersList = [
    { ...MOCK_USER, id: "usr_99812", fullName: "Jane Doe", email: "jane.doe@enterprise.com", role: "applicant", status: "Verified" },
    { ...MOCK_USER, id: "usr_88291", fullName: "John Smith", email: "john.smith@gmail.com", role: "applicant", status: "Rejected" },
    { ...MOCK_USER, id: "usr_00912", fullName: "Robert Miller", email: "robert.m@fintech.io", role: "applicant", status: "Pending Review" }
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Users Database</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Review and manage applicant profiles registered on the platform.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold">
                  <th className="pb-3 font-semibold">User Details</th>
                  <th className="pb-3 font-semibold">Role</th>
                  <th className="pb-3 font-semibold">Registered Date</th>
                  <th className="pb-3 font-semibold">Verification status</th>
                  <th className="pb-3 font-semibold">Security checks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {usersList.map((usr) => (
                  <tr key={usr.id} className="text-slate-650 dark:text-slate-350">
                    <td className="py-4">
                      <div className="font-semibold text-slate-900 dark:text-white leading-normal">{usr.fullName}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{usr.email}</div>
                    </td>
                    <td className="py-4 capitalize font-semibold">{usr.role}</td>
                    <td className="py-4 flex items-center gap-1.5 py-4.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {new Date(usr.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                        usr.status === "Verified" ? "text-emerald-700 bg-emerald-50 border-emerald-100" : usr.status === "Rejected" ? "text-rose-700 bg-rose-50 border-rose-100" : "text-amber-700 bg-amber-50 border-amber-100"
                      }`}>
                        {usr.status}
                      </span>
                    </td>
                    <td className="py-4 text-emerald-500 font-semibold flex items-center gap-1">
                      <ShieldCheck className="h-4 w-4" /> MFA Enforced
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

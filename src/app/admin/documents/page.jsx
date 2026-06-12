"use client";
import AppShell from "@/components/layout/AppShell";
import { FileText, Calendar, Eye, Download, Search } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminDocumentsPage() {
  const [search, setSearch] = useState("");

  const docs = [
    { id: "doc_001", name: "passport_jane_doe.png", type: "Passport", size: "4.2MB", user: "Jane Doe", date: "2026-05-29T10:15:30Z", status: "Verified" },
    { id: "doc_002", name: "id_card_blurred.jpg", type: "ID Card", size: "2.1MB", user: "John Smith", date: "2026-05-28T14:22:10Z", status: "Rejected" },
    { id: "doc_003", name: "driver_license.jpg", type: "Driver's License", size: "5.4MB", user: "Robert Miller", date: "2026-05-29T15:40:00Z", status: "Pending Review" }
  ];

  const filteredDocs = docs.filter(d => d.user.toLowerCase().includes(search.toLowerCase()) || d.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Document Vault</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Review and audit government identity scans loaded by applicants.
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex items-center bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="Search by document or user..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2.5 pl-10 rounded-xl border border-slate-250 dark:border-slate-855 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-650 transition-colors"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          </div>
        </div>

        {/* Table list */}
        <div className="bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold">
                  <th className="pb-3 font-semibold">Document scan file</th>
                  <th className="pb-3 font-semibold">Classification Type</th>
                  <th className="pb-3 font-semibold">Uploader applicant</th>
                  <th className="pb-3 font-semibold">Date uploaded</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="text-slate-650 dark:text-slate-350">
                    <td className="py-4">
                      <div className="font-semibold text-slate-900 dark:text-white leading-normal">{doc.name}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{doc.size}</div>
                    </td>
                    <td className="py-4 font-semibold text-slate-800 dark:text-slate-250">{doc.type}</td>
                    <td className="py-4 text-slate-800 dark:text-slate-250 font-medium">{doc.user}</td>
                    <td className="py-4 flex items-center gap-1.5 py-4.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {new Date(doc.date).toLocaleDateString()}
                    </td>
                    <td className="py-4 text-right font-semibold space-x-2">
                      <button onClick={() => toast.info(`File ${doc.name} check started.`)} className="text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer">
                        View
                      </button>
                      <button onClick={() => toast.success(`Receipt downloaded: ${doc.name}`)} className="text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer">
                        Download
                      </button>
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

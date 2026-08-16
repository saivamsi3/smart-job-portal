import StatusBadge from "@/components/StatusBadge";
import { Download, FileText, User } from "lucide-react";

export interface ApplicationRow {
  id: number;
  candidate: string;
  job: string;
  date: string;
  status: string;
  resume?: string | null;
}

interface ApplicationTableProps {
  rows: ApplicationRow[];
  emptyMessage?: string;
  onStatusChange?: (id: number, status: string) => void;
}

const actions = ["Shortlisted", "Hired", "Rejected"];

export default function ApplicationTable({
  rows,
  emptyMessage = "No applications found.",
  onStatusChange,
}: ApplicationTableProps) {
  if (rows.length === 0) {
    return (
      <div className="glass-card rounded-3xl p-12 text-center text-sm font-semibold text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-white/10">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="border-b border-slate-200/80 bg-slate-100/70 uppercase tracking-wider text-slate-600 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-300">
            <tr>
              <th className="px-6 py-4 font-bold">Candidate</th>
              <th className="px-6 py-4 font-bold">Applied Position</th>
              <th className="px-6 py-4 font-bold">Date</th>
              <th className="px-6 py-4 font-bold">Status</th>
              <th className="px-6 py-4 font-bold">Resume</th>
              {onStatusChange && (
                <th className="px-6 py-4 text-right font-bold">Manage Status</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 dark:divide-white/5 bg-white/40 dark:bg-slate-900/40">
            {rows.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-slate-100/60 dark:hover:bg-slate-800/40">
                <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-xs font-extrabold text-white shadow-sm">
                      {row.candidate ? row.candidate.charAt(0).toUpperCase() : "C"}
                    </span>
                    <span>{row.candidate}</span>
                  </div>
                </td>
                <td className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                  {row.job}
                </td>
                <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">
                  {row.date}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={row.status} />
                </td>
                <td className="px-6 py-4">
                  {row.resume ? (
                    <a
                      href={`/uploads/${row.resume}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-50/80 px-3 py-1 text-[11px] font-bold text-blue-600 transition hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400"
                    >
                      <Download size={12} /> View Resume
                    </a>
                  ) : (
                    <span className="text-slate-400 text-[11px]">Not uploaded</span>
                  )}
                </td>
                {onStatusChange && (
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1.5">
                      {actions.map((action) => (
                        <button
                          key={action}
                          onClick={() => onStatusChange(row.id, action)}
                          className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                            action === "Hired"
                              ? "border-emerald-500/40 text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/10"
                              : action === "Rejected"
                                ? "border-rose-500/40 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                                : "border-indigo-500/40 text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-500/10"
                          }`}
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  MailCheck,
  XCircle,
} from "lucide-react";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";

type Application = {
  id: number;
  job_id: number;
  candidate_name: string;
  resume: string | null;
  title: string;
  status: string;
  created_at: string;
};

const fallbackApplications: Application[] = [
  { id: 1, job_id: 1, candidate_name: "User", resume: "resume.pdf", title: "Frontend Developer", status: "Shortlisted", created_at: new Date().toISOString() },
  { id: 2, job_id: 2, candidate_name: "User", resume: null, title: "Backend Engineer", status: "Pending", created_at: new Date().toISOString() },
  { id: 3, job_id: 3, candidate_name: "User", resume: "resume.pdf", title: "Product Designer", status: "Rejected", created_at: new Date().toISOString() },
  { id: 4, job_id: 4, candidate_name: "User", resume: "resume.pdf", title: "Data Scientist", status: "Hired", created_at: new Date().toISOString() },
];

const stages = ["Applied", "Pending", "Shortlisted", "Hired"];

export default function CandidateApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/applications");
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        if (!cancelled) setApplications(data.length > 0 ? data : fallbackApplications);
      } catch {
        if (!cancelled) setApplications(fallbackApplications);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  function timelineStatus(status: string) {
    const idx = stages.indexOf(status);
    return idx >= 0 ? idx : 0;
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
          Application Status
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
          My Applications
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Track the progress of every application in real time.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Total", value: applications.length, icon: ClipboardList, color: "text-blue-600 dark:text-blue-400" },
          { label: "In progress", value: applications.filter((a) => a.status === "Pending" || a.status === "Applied" || a.status === "Shortlisted").length, icon: Clock, color: "text-amber-600 dark:text-amber-400" },
          { label: "Hired", value: applications.filter((a) => a.status === "Hired").length, icon: CheckCircle2, color: "text-emerald-600 dark:text-emerald-400" },
          { label: "Rejected", value: applications.filter((a) => a.status === "Rejected").length, icon: XCircle, color: "text-rose-600 dark:text-rose-400" },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-2xl p-5">
            <stat.icon size={20} className={stat.color} />
            <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
              {stat.value}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {loading ? (
        <Loader label="Loading applications..." />
      ) : applications.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center">
          <Briefcase size={48} className="mx-auto text-slate-400" />
          <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
            No applications yet
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Browse jobs and apply to start tracking your applications.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {applications.map((app) => {
            const statusIdx = timelineStatus(app.status);
            const rejected = app.status === "Rejected";

            return (
              <div key={app.id} className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {app.title}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                      <MailCheck size={14} />
                      Applied {new Date(app.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>

                {rejected ? (
                  <div className="mt-6 flex items-center gap-3 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-400">
                    <XCircle size={18} className="shrink-0" />
                    This application was not successful this time. Keep going —
                    new opportunities are added daily.
                  </div>
                ) : (
                  <div className="mt-6 flex items-center">
                    {stages.map((stage, i) => {
                      const done = i <= statusIdx;
                      return (
                        <div key={stage} className="flex flex-1 items-center last:flex-none">
                          <div className="flex flex-col items-center">
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition ${
                                done
                                  ? "gradient-bg text-white shadow-lg shadow-blue-600/30"
                                  : "border-2 border-slate-300 text-slate-400 dark:border-slate-600"
                              }`}
                            >
                              {done ? <CheckCircle2 size={16} /> : i + 1}
                            </span>
                            <span
                              className={`mt-2 text-xs font-medium ${
                                done
                                  ? "text-slate-900 dark:text-white"
                                  : "text-slate-400"
                              }`}
                            >
                              {stage}
                            </span>
                          </div>
                          {i < stages.length - 1 ? (
                            <ChevronRight
                              size={18}
                              className={`mx-1 -translate-y-3 sm:mx-2 ${
                                i < statusIdx
                                  ? "text-blue-600 dark:text-blue-400"
                                  : "text-slate-300 dark:text-slate-600"
                              }`}
                            />
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

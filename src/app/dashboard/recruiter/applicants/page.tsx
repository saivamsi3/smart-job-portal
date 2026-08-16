"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download, FileText, Users } from "lucide-react";
import ApplicationTable from "@/components/ApplicationTable";
import StatusBadge from "@/components/StatusBadge";
import Loader from "@/components/Loader";

type Applicant = {
  id: number;
  job_id: number;
  candidate_name: string;
  resume: string | null;
  title: string;
  status: string;
  created_at: string;
};

const fallbackApplicants: Applicant[] = [
  { id: 1, job_id: 1, candidate_name: "Aarav Mehta", resume: "aarav.pdf", title: "Frontend Developer", status: "Shortlisted", created_at: new Date().toISOString() },
  { id: 2, job_id: 1, candidate_name: "Sneha Reddy", resume: "sneha.pdf", title: "Frontend Developer", status: "Pending", created_at: new Date().toISOString() },
  { id: 3, job_id: 2, candidate_name: "Rohan Das", resume: null, title: "Backend Engineer", status: "Pending", created_at: new Date().toISOString() },
  { id: 4, job_id: 2, candidate_name: "Kavya Nair", resume: "kavya.pdf", title: "Backend Engineer", status: "Hired", created_at: new Date().toISOString() },
];

export default function RecruiterApplicantsPage() {
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/applications");
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        if (!cancelled) setApplicants(data.length > 0 ? data : fallbackApplicants);
      } catch {
        if (!cancelled) setApplicants(fallbackApplicants);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function updateStatus(id: number, status: string) {
    const res = await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => null);
    setApplicants((current) =>
      current.map((app) => (app.id === id ? { ...app, status } : app))
    );
    void res;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Applicants
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
            Review applications
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Shortlist, hire, or reject candidates from one place.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
          <Users size={16} /> {applicants.length} applicants
        </span>
      </div>

      {/* Summary badges */}
      <div className="flex flex-wrap gap-3">
        {["Pending", "Shortlisted", "Hired", "Rejected"].map((status) => {
          const count = applicants.filter((a) => a.status === status).length;
          return (
            <div key={status} className="glass flex items-center gap-3 rounded-2xl px-5 py-3">
              <StatusBadge status={status} />
              <span className="text-xl font-bold text-slate-900 dark:text-white">{count}</span>
            </div>
          );
        })}
      </div>

      {loading ? (
        <Loader label="Loading applicants..." />
      ) : (
        <>
          <ApplicationTable
            rows={applicants.map((app) => ({
              id: app.id,
              candidate: app.candidate_name,
              job: app.title,
              date: new Date(app.created_at).toLocaleDateString(),
              status: app.status,
              resume: app.resume,
            }))}
            emptyMessage="No applicants yet. Share your job posts to attract candidates."
            onStatusChange={updateStatus}
          />

          {/* Resume download cards */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Resumes
            </h2>
            <div className="mt-4 space-y-2.5">
              {applicants.filter((a) => a.resume).length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No resumes uploaded yet.
                </p>
              ) : (
                applicants
                  .filter((a) => a.resume)
                  .map((app) => (
                    <div
                      key={app.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/50"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                          <FileText size={20} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-slate-900 dark:text-white">
                            {app.resume}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {app.candidate_name} • {app.title}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => alert(`Downloading ${app.resume}`)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 text-xs font-medium text-slate-600 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-600 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                      >
                        <Download size={14} /> Download
                      </button>
                    </div>
                  ))
              )}
            </div>
          </div>
        </>
      )}

      <Link
        href="/dashboard/recruiter"
        className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
      >
        ← Back to Recruiter Dashboard
      </Link>
    </div>
  );
}

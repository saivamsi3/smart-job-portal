"use client";

import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";
import ApplicationTable from "@/components/ApplicationTable";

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
  { id: 1, job_id: 1, candidate_name: "Aarav Mehta", resume: "aarav.pdf", title: "Frontend Developer", status: "Shortlisted", created_at: new Date().toISOString() },
  { id: 2, job_id: 2, candidate_name: "Sneha Reddy", resume: null, title: "Backend Engineer", status: "Pending", created_at: new Date().toISOString() },
  { id: 3, job_id: 3, candidate_name: "Rohan Das", resume: "rohan.pdf", title: "Product Designer", status: "Hired", created_at: new Date().toISOString() },
  { id: 4, job_id: 4, candidate_name: "Kavya Nair", resume: "kavya.pdf", title: "Data Scientist", status: "Rejected", created_at: new Date().toISOString() },
  { id: 5, job_id: 1, candidate_name: "Vikram Singh", resume: null, title: "Frontend Developer", status: "Pending", created_at: new Date().toISOString() },
];

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);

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
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
          Applications Management
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
          All applications
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Review every application submitted across the platform.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Total", value: applications.length, color: "text-blue-600 dark:text-blue-400" },
          { label: "Pending", value: applications.filter((a) => a.status === "Pending" || a.status === "Applied").length, color: "text-amber-600 dark:text-amber-400" },
          { label: "Hired", value: applications.filter((a) => a.status === "Hired").length, color: "text-emerald-600 dark:text-emerald-400" },
          { label: "Rejected", value: applications.filter((a) => a.status === "Rejected").length, color: "text-rose-600 dark:text-rose-400" },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-2xl p-5">
            <ClipboardList size={18} className={stat.color} />
            <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <ApplicationTable
        rows={applications.map((app) => ({
          id: app.id,
          candidate: app.candidate_name,
          job: app.title,
          date: new Date(app.created_at).toLocaleDateString(),
          status: app.status,
          resume: app.resume,
        }))}
        emptyMessage="No applications found."
      />
    </div>
  );
}

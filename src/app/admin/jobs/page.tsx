"use client";

import { useEffect, useMemo, useState } from "react";
import { Briefcase, Building2, MapPin, Search, Trash2 } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string | null;
  salary: number | null;
  created_at?: string;
};

const fallbackJobs: Job[] = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Acme Labs",
    location: "Remote",
    salary: 12,
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "Northwind",
    location: "New York",
    salary: 15,
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Product Designer",
    company: "Pixelworks",
    location: "Bengaluru",
    salary: 10,
    created_at: new Date().toISOString(),
  },
  {
    id: 4,
    title: "Data Scientist",
    company: "Datamind",
    location: "San Francisco",
    salary: 22,
    created_at: new Date().toISOString(),
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "Cloudsphere",
    location: "Remote",
    salary: 18,
    created_at: new Date().toISOString(),
  },
];

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/jobs");
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        const list = data.jobs ?? data;
        if (!cancelled) setJobs(list.length > 0 ? list : fallbackJobs);
      } catch {
        if (!cancelled) setJobs(fallbackJobs);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(
    () =>
      jobs.filter(
        (j) =>
          !query ||
          j.title.toLowerCase().includes(query.toLowerCase()) ||
          j.company.toLowerCase().includes(query.toLowerCase()),
      ),
    [jobs, query],
  );

  async function removeJob(id: number) {
    await fetch(`/api/jobs/${id}`, { method: "DELETE" }).catch(() => {});
    setJobs((prev) => prev.filter((j) => j.id !== id));
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
          Jobs Management
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
          Manage job listings
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Monitor and moderate all jobs posted on the platform.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {[
          { label: "Total Jobs", value: jobs.length, icon: Briefcase },
          {
            label: "Remote",
            value: jobs.filter((j) => j.location === "Remote").length,
            icon: MapPin,
          },
          {
            label: "With Salary",
            value: jobs.filter((j) => j.salary).length,
            icon: Building2,
          },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-2xl p-5">
            <stat.icon size={18} className="text-blue-600 dark:text-blue-400" />
            <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
              {stat.value}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="glass flex items-center gap-2 rounded-xl px-4">
        <Search size={16} className="text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
          placeholder="Search jobs by title or company..."
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Job</th>
              <th className="px-5 py-3.5 font-semibold">Location</th>
              <th className="px-5 py-3.5 font-semibold">Salary</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900/40">
            {filtered.map((job) => (
              <tr
                key={job.id}
                className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-bg text-white">
                      <Building2 size={18} />
                    </span>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {job.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {job.company}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                  {job.location ?? "Remote"}
                </td>
                <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                  {job.salary ? `${job.salary} LPA` : "—"}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status="Active" />
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    onClick={() => removeJob(job.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:border-rose-500 hover:text-rose-600 dark:border-slate-600 dark:text-slate-300 dark:hover:border-rose-500 dark:hover:text-rose-400"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

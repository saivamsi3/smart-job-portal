"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Building2,
  MapPin,
  Pencil,
  PlusCircle,
  Save,
  Trash2,
  X,
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string | null;
  salary: number | null;
  description: string | null;
  created_at?: string;
};

const fallbackJobs: Job[] = [
  { id: 1, title: "Frontend Developer", company: "Acme Labs", location: "Remote", salary: 12, description: "Build modern user interfaces with React and Next.js.", created_at: new Date().toISOString() },
  { id: 2, title: "Backend Engineer", company: "Acme Labs", location: "New York", salary: 15, description: "Develop scalable APIs and database services.", created_at: new Date().toISOString() },
  { id: 3, title: "DevOps Engineer", company: "Acme Labs", location: "Remote", salary: 18, description: "Own CI/CD pipelines and infrastructure.", created_at: new Date().toISOString() },
];

export default function ManageJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ title: "", location: "", salary: "", description: "" });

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
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  function startEdit(job: Job) {
    setEditingId(job.id);
    setEditForm({
      title: job.title,
      location: job.location ?? "",
      salary: job.salary ? String(job.salary) : "",
      description: job.description ?? "",
    });
  }

  async function saveEdit(id: number) {
    const res = await fetch(`/api/jobs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editForm.title,
        location: editForm.location,
        salary: editForm.salary ? Number(editForm.salary) : null,
        description: editForm.description,
      }),
    });
    if (res.ok) {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === id
            ? {
                ...j,
                title: editForm.title,
                location: editForm.location,
                salary: editForm.salary ? Number(editForm.salary) : null,
                description: editForm.description,
              }
            : j
        )
      );
    }
    setEditingId(null);
  }

  async function deleteJob(id: number) {
    await fetch(`/api/jobs/${id}`, { method: "DELETE" }).catch(() => {});
    setJobs((prev) => prev.filter((j) => j.id !== id));
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100";

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Manage Jobs
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
            Your job postings
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Edit, close, or remove your job listings.
          </p>
        </div>
        <Link
          href="/dashboard/recruiter/post-job"
          className="inline-flex shrink-0 items-center gap-2 rounded-full gradient-bg px-5 py-3 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition hover:opacity-90"
        >
          <PlusCircle size={16} /> Post New Job
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass relative h-28 overflow-hidden rounded-2xl">
              <div className="shimmer absolute inset-0" />
            </div>
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center">
          <Building2 size={48} className="mx-auto text-slate-400" />
          <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
            No jobs posted yet
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Post your first job to start receiving applications.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="glass rounded-2xl p-6">
              {editingId === job.id ? (
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Edit job
                    </h3>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                      aria-label="Cancel edit"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      value={editForm.title}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      className={inputClass}
                      placeholder="Job title"
                    />
                    <input
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      className={inputClass}
                      placeholder="Location"
                    />
                    <input
                      value={editForm.salary}
                      onChange={(e) => setEditForm({ ...editForm, salary: e.target.value })}
                      className={inputClass}
                      placeholder="Salary (LPA)"
                    />
                    <textarea
                      rows={2}
                      value={editForm.description}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      className={`${inputClass} resize-none`}
                      placeholder="Description"
                    />
                  </div>
                  <button
                    onClick={() => saveEdit(job.id)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full gradient-bg px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition hover:opacity-90"
                  >
                    <Save size={15} /> Save Changes
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {job.title}
                      </h3>
                      <StatusBadge status="Active" />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 size={14} /> {job.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} /> {job.location ?? "Remote"}
                      </span>
                      {job.salary ? (
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">
                          {job.salary} LPA
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => startEdit(job)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 text-xs font-medium text-slate-600 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-600 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      onClick={() => deleteJob(job.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 text-xs font-medium text-slate-600 transition hover:border-rose-500 hover:text-rose-600 dark:border-slate-600 dark:text-slate-300 dark:hover:border-rose-500 dark:hover:text-rose-400"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  FolderKanban,
  PlusCircle,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";
import StatsCard from "@/components/StatsCard";
import StatusBadge from "@/components/StatusBadge";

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
  { id: 1, job_id: 1, candidate_name: "Aarav Mehta", resume: "aarav.pdf", title: "Senior Frontend Engineer", status: "Shortlisted", created_at: new Date().toISOString() },
  { id: 2, job_id: 1, candidate_name: "Sneha Reddy", resume: "sneha.pdf", title: "Senior Frontend Engineer", status: "Pending", created_at: new Date().toISOString() },
  { id: 3, job_id: 2, candidate_name: "Rohan Das", resume: null, title: "Backend Platform Architect", status: "Hired", created_at: new Date().toISOString() },
];

export default function RecruiterDashboardPage() {
  const [applicants, setApplicants] = useState<Applicant[]>([]);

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
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalJobs = 12;
  const activeJobs = 8;
  const hired = applicants.filter((a) => a.status === "Hired").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/80 pb-6 dark:border-white/10">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-3 py-0.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
            <Sparkles size={12} /> Employer Studio
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Recruitment Overview 🚀
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Track active job postings, evaluate candidate applications, and hire top talent.
          </p>
        </div>

        <Link
          href="/dashboard/recruiter/post-job"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-500/25 transition hover:scale-105"
        >
          <PlusCircle size={18} />
          <span>Post New Opening</span>
        </Link>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        <StatsCard
          label="Total Job Posts"
          value={totalJobs}
          icon={FolderKanban}
          gradient="from-blue-600 to-indigo-600"
          trend={`${activeJobs} Active Now`}
        />
        <StatsCard
          label="Active Hiring Roles"
          value={activeJobs}
          icon={Briefcase}
          gradient="from-emerald-500 to-teal-500"
        />
        <StatsCard
          label="Total Candidates"
          value={applicants.length}
          icon={Users}
          gradient="from-violet-600 to-purple-600"
          trend="+12% growth"
        />
        <StatsCard
          label="Hired Candidates"
          value={hired}
          icon={CheckCircle2}
          gradient="from-amber-500 to-orange-500"
        />
      </div>

      {/* Quick Action Bar */}
      <div className="glass-card rounded-3xl p-7 border border-slate-200/80 dark:border-white/10 shadow-xl">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Employer Quick Actions</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Create Job Listing", href: "/dashboard/recruiter/post-job", icon: FileText, desc: "Publish new opening with salary & skills" },
            { label: "Manage Active Jobs", href: "/dashboard/recruiter/jobs", icon: FolderKanban, desc: "Edit status, title, or edit job details" },
            { label: "Company Profile", href: "/dashboard/recruiter/company", icon: Building2, desc: "Update company details & branding" },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                href={action.href}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white/50 p-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-white dark:border-white/5 dark:bg-slate-800/40 dark:hover:bg-slate-800"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                  <Icon size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {action.label}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{action.desc}</p>
                </div>
                <ArrowRight size={16} className="ml-auto mt-1 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Applicants Section */}
      <div className="glass-card rounded-3xl p-7 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Recent Applicant Activity
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Review resume submissions and shortlist top talent</p>
          </div>
          <Link
            href="/dashboard/recruiter/applicants"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
          >
            <span>View All Applicants</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="space-y-3.5">
          {applicants.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm font-medium text-slate-500 dark:border-white/10">
              No applicants received yet. Post jobs to start receiving candidate submissions.
            </p>
          ) : (
            applicants.slice(0, 4).map((applicant) => (
              <div
                key={applicant.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/60 p-4 transition-all hover:border-blue-500/40 hover:bg-white dark:border-white/5 dark:bg-slate-800/40 dark:hover:bg-slate-800/80"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-sm font-extrabold text-white shadow-md">
                    {applicant.candidate_name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 dark:text-white text-sm">
                      {applicant.candidate_name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <UserRound size={12} /> Applied for <span className="font-semibold text-slate-700 dark:text-slate-200">{applicant.title}</span>
                    </p>
                  </div>
                </div>
                <StatusBadge status={applicant.status} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

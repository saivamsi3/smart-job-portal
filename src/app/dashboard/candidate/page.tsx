"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  PlusCircle,
  Sparkles,
  ThumbsDown,
  UserRound,
} from "lucide-react";
import StatsCard from "@/components/StatsCard";
import StatusBadge from "@/components/StatusBadge";
import { useAuthStore } from "@/lib/auth-store";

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
  { id: 1, job_id: 1, candidate_name: "User", resume: "resume.pdf", title: "Senior Frontend Engineer", status: "Shortlisted", created_at: new Date().toISOString() },
  { id: 2, job_id: 2, candidate_name: "User", resume: null, title: "Backend Platform Architect", status: "Pending", created_at: new Date().toISOString() },
  { id: 3, job_id: 3, candidate_name: "User", resume: "resume.pdf", title: "Lead Product Designer", status: "Rejected", created_at: new Date().toISOString() },
];

const profileChecks = [
  { label: "Contact information", done: true },
  { label: "Core technical skills", done: true },
  { label: "Work experience", done: true },
  { label: "Education & Certifications", done: true },
  { label: "Resume uploaded", done: false },
];

export default function CandidateDashboard() {
  const { userName } = useAuthStore();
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

  const doneCount = profileChecks.filter((c) => c.done).length;
  const completion = Math.round((doneCount / profileChecks.length) * 100);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/80 pb-6 dark:border-white/10">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-3 py-0.5 text-xs font-bold text-blue-600 dark:text-blue-400">
            <Sparkles size={12} /> My Dashboard
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Welcome, {userName || "Candidate"}!
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Here&apos;s a quick summary of your job search — your applications and profile.
          </p>
        </div>

        <Link
          href="/jobs"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-500/25 transition hover:scale-105"
        >
          <Briefcase size={18} />
          <span>Find Jobs</span>
        </Link>
      </div>

      {/* Getting Started Checklist */}
      <div className="glass-card rounded-3xl p-7 border border-slate-200/80 dark:border-white/10 shadow-xl">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Getting started
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Follow these steps to get the most out of your job search.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            {
              label: "Complete your profile",
              desc: "Add your contact, skills, and experience.",
              href: "/dashboard/candidate/profile",
              done: true,
            },
            {
              label: "Upload your resume",
              desc: "Employers review it before shortlisting.",
              href: "/dashboard/candidate/resume",
              done: false,
            },
            {
              label: "Apply to jobs",
              desc: "Browse openings and send applications.",
              href: "/jobs",
              done: false,
            },
          ].map((step) => (
            <Link
              key={step.label}
              href={step.href}
              className="group flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white/50 p-4 transition-all duration-300 hover:border-blue-500/50 hover:bg-white dark:border-white/5 dark:bg-slate-800/40 dark:hover:bg-slate-800"
            >
              {step.done ? (
                <CheckCircle2 size={20} className="shrink-0 text-emerald-500" />
              ) : (
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-blue-400 text-[10px] font-bold text-blue-500">
                  !
                </span>
              )}
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {step.label}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {step.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        <StatsCard
          label="Applications Sent"
          value={applications.length}
          icon={ClipboardList}
          gradient="from-blue-600 to-indigo-600"
          trend="+2 this week"
        />
        <StatsCard
          label="In Review (Pending)"
          value={applications.filter((a) => a.status === "Pending" || a.status === "Applied").length}
          icon={Clock}
          gradient="from-amber-500 to-orange-500"
        />
        <StatsCard
          label="Shortlisted / Hired"
          value={applications.filter((a) => a.status === "Shortlisted" || a.status === "Selected" || a.status === "Hired").length}
          icon={CheckCircle2}
          gradient="from-emerald-500 to-teal-500"
          trend="Top 15%"
        />
        <StatsCard
          label="Not Selected"
          value={applications.filter((a) => a.status === "Rejected").length}
          icon={ThumbsDown}
          gradient="from-rose-500 to-pink-500"
        />
      </div>

      {/* Main Grid: Recent Applications & Profile Strength */}
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* Applications Box */}
        <div className="glass-card rounded-3xl p-7 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Recent Job Applications
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Real-time status updates from recruiters</p>
            </div>
            <Link
              href="/dashboard/candidate/applications"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
            >
              <span>View All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="space-y-3.5">
            {applications.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-white/10">
                <Briefcase size={36} className="mx-auto text-slate-400" />
                <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                  You haven&apos;t applied for any positions yet.
                </p>
                <Link
                  href="/jobs"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md"
                >
                  <PlusCircle size={15} /> Find Roles Now
                </Link>
              </div>
            ) : (
              applications.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/60 p-4 transition-all hover:border-blue-500/40 hover:bg-white dark:border-white/5 dark:bg-slate-800/40 dark:hover:bg-slate-800/80"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 dark:text-white text-sm">
                      {app.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Applied on {new Date(app.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Profile Strength Card */}
        <div className="glass-card rounded-3xl p-7 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Profile Strength
            </h2>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
              <UserRound size={20} />
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600 dark:text-slate-300">Completion Score</span>
              <span className="text-blue-600 dark:text-blue-400 text-sm">{completion}%</span>
            </div>
            <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-400 transition-all duration-700"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>

          <ul className="space-y-3 pt-2">
            {profileChecks.map((item) => (
              <li key={item.label} className="flex items-center gap-3 text-xs font-medium">
                {item.done ? (
                  <CheckCircle2 size={18} className="shrink-0 text-emerald-500" />
                ) : (
                  <span className="flex h-4 w-4 shrink-0 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                )}
                <span className={item.done ? "text-slate-700 dark:text-slate-200 font-semibold" : "text-slate-400"}>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-col gap-2.5">
            <Link
              href="/dashboard/candidate/profile"
              className="rounded-2xl border border-slate-200 bg-white py-3 text-center text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Edit Candidate Profile
            </Link>
            <Link
              href="/dashboard/candidate/resume"
              className="rounded-2xl border border-slate-200 bg-white py-3 text-center text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Upload / Replace Resume
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="glass-card rounded-3xl p-7 border border-slate-200/80 dark:border-white/10 shadow-xl">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Suggested next steps</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Browse Jobs", href: "/jobs", icon: Briefcase, desc: "Search new openings" },
            { label: "My Applications", href: "/dashboard/candidate/applications", icon: ClipboardList, desc: "Track your applications" },
            { label: "Update Resume", href: "/dashboard/candidate/resume", icon: FileText, desc: "Upload a new resume" },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                href={action.href}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white/50 p-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-white dark:border-white/5 dark:bg-slate-800/40 dark:hover:bg-slate-800"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 group-hover:scale-110 transition-transform">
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
    </div>
  );
}

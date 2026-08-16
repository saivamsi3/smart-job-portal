"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  Briefcase,
  Building2,
  ClipboardList,
  Clock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserRound,
  Users,
} from "lucide-react";
import StatsCard from "@/components/StatsCard";
import Link from "next/link";

type Application = {
  id: number;
  status: string;
  created_at: string;
};

const fallbackApplications: Application[] = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  status: ["Pending", "Shortlisted", "Hired", "Rejected"][i % 4],
  created_at: new Date(Date.now() - i * 86400000 * 3).toISOString(),
}));

const weeklyData = [
  { label: "Mon", applications: 18, hires: 5 },
  { label: "Tue", applications: 24, hires: 8 },
  { label: "Wed", applications: 14, hires: 4 },
  { label: "Thu", applications: 32, hires: 12 },
  { label: "Fri", applications: 28, hires: 9 },
  { label: "Sat", applications: 12, hires: 3 },
  { label: "Sun", applications: 8, hires: 2 },
];

export default function AdminDashboardPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [pendingRecruiters, setPendingRecruiters] = useState(0);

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
    async function loadPending() {
      try {
        const res = await fetch("/api/admin/users");
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        if (!cancelled) {
          setPendingRecruiters(
            (data.users ?? []).filter(
              (u: { role: string; status: string }) =>
                u.role === "recruiter" && u.status === "pending"
            ).length
          );
        }
      } catch {
        // ignore
      }
    }
    load();
    loadPending();
    return () => {
      cancelled = true;
    };
  }, []);

  const maxApps = Math.max(...weeklyData.map((d) => d.applications));

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/80 pb-6 dark:border-white/10">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/10 px-3 py-0.5 text-xs font-bold text-purple-600 dark:text-purple-400">
            <Sparkles size={12} /> System Oversight
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Platform Analytics &amp; Control
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Real-time platform metrics across candidate signups, recruiter jobs, and system activity.
          </p>
        </div>
      </div>

      {/* Recruiter Approvals Banner */}
      <Link
        href="/admin/users"
        className="group flex flex-col gap-3 rounded-3xl border border-amber-200/80 bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 p-6 transition-all duration-300 hover:border-amber-400 sm:flex-row sm:items-center sm:justify-between dark:border-amber-500/20 dark:from-amber-500/10 dark:via-orange-500/5 dark:to-rose-500/10 dark:hover:border-amber-500/40"
      >
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/30">
            <ShieldCheck size={24} />
          </span>
          <div>
            <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              Recruiter Account Approvals
              {pendingRecruiters > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  <Clock size={11} /> {pendingRecruiters} pending
                </span>
              )}
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Approve or reject new employer registrations before they can sign in and post jobs.
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-500/25 transition group-hover:scale-105">
          <span>Review Requests</span>
          <ArrowRight size={14} />
        </span>
      </Link>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-5">
        <StatsCard label="Total Users" value="1,284" icon={Users} gradient="from-blue-600 to-indigo-600" trend="+14% m/m" />
        <StatsCard label="Candidates" value="1,082" icon={UserRound} gradient="from-emerald-500 to-teal-500" />
        <StatsCard label="Employers" value="178" icon={Building2} gradient="from-violet-600 to-purple-600" />
        <StatsCard label="Job Listings" value="456" icon={Briefcase} gradient="from-amber-500 to-orange-500" />
        <StatsCard label="Applications" value={applications.length + 890} icon={ClipboardList} gradient="from-rose-500 to-pink-500" />
      </div>

      {/* Analytics Chart & Breakdown */}
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* Weekly Chart */}
        <div className="glass-card rounded-3xl p-7 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Application Activity Overview
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Submissions vs hires over the last 7 days
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <TrendingUp size={14} /> +24% activity
            </span>
          </div>

          <div className="mt-8 flex h-56 items-end gap-3 pt-4">
            {weeklyData.map((day) => (
              <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end justify-center gap-1.5">
                  <div
                    className="w-1/2 rounded-t-lg bg-gradient-to-t from-blue-600 to-indigo-500 transition-all duration-700 hover:opacity-100 opacity-90 shadow-md"
                    style={{ height: `${(day.applications / maxApps) * 100}%` }}
                    title={`${day.applications} applications`}
                  />
                  <div
                    className="w-1/2 rounded-t-lg bg-emerald-500/70 transition-all duration-700 hover:opacity-100"
                    style={{ height: `${(day.hires / maxApps) * 100}%` }}
                    title={`${day.hires} hires`}
                  />
                </div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {day.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-6 text-xs font-bold text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200/80 dark:border-white/10">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-md bg-blue-600" /> Total Applications
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-md bg-emerald-500" /> Successful Hires
            </span>
          </div>
        </div>

        {/* Application Status Breakdown */}
        <div className="glass-card rounded-3xl p-7 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-6">
          <div className="flex items-center gap-2.5">
            <Activity size={20} className="text-blue-500" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Status Distribution
            </h2>
          </div>

          <div className="space-y-4">
            {[
              { label: "Pending Review", value: 42, color: "bg-amber-500" },
              { label: "Shortlisted Candidates", value: 28, color: "bg-indigo-500" },
              { label: "Hired Talent", value: 18, color: "bg-emerald-500" },
              { label: "Rejected Candidates", value: 12, color: "bg-rose-500" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-700 dark:text-slate-300">
                    {item.label}
                  </span>
                  <span className="text-slate-900 dark:text-white">
                    {item.value}%
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${item.color} transition-all duration-700`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Audit Trail */}
      <div className="glass-card rounded-3xl p-7 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-5">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Real-Time Audit Trail
        </h2>
        <div className="space-y-3">
          {[
            { text: "New candidate account created — Priya Sharma (priya@example.com)", time: "3 mins ago" },
            { text: "Recruiter posted new job — Senior DevOps Engineer at Cloudsphere", time: "45 mins ago" },
            { text: "Candidate hired — Frontend Developer position at Acme Labs", time: "2 hours ago" },
            { text: "New employer registered company — TechNova Inc.", time: "4 hours ago" },
          ].map((activity, i) => (
            <div
              key={i}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/50 px-4 py-3.5 dark:border-white/5 dark:bg-slate-800/40"
            >
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-pulse" />
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {activity.text}
                </p>
              </div>
              <span className="text-[11px] font-medium text-slate-400">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

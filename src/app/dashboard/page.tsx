"use client";

import Link from "next/link";
import { useAuthStore } from "@/lib/auth-store";

export default function DashboardPage() {
  const { userName } = useAuthStore();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Welcome back, {userName}</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Link href="/dashboard/recruiter" className="rounded-2xl border border-slate-200 p-6 hover:bg-slate-50">
            <h2 className="text-xl font-semibold">Recruiter view</h2>
            <p className="mt-2 text-sm text-slate-600">Manage job postings and applicants.</p>
          </Link>
          <Link href="/dashboard/candidate" className="rounded-2xl border border-slate-200 p-6 hover:bg-slate-50">
            <h2 className="text-xl font-semibold">Candidate view</h2>
            <p className="mt-2 text-sm text-slate-600">Track applications and job updates.</p>
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/jobs" className="rounded-full bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700">
            Continue to Jobs
          </Link>
          <Link href="/applications" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
            View Applications
          </Link>
        </div>
      </div>
    </main>
  );
}

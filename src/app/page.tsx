"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  ClipboardCheck,
  FileText,
  SearchCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

const steps = [
  {
    title: "Create your free account",
    text: "Sign up as a Job Seeker in under a minute.",
    icon: UserRound,
  },
  {
    title: "Build your profile",
    text: "Add your details and upload your resume.",
    icon: FileText,
  },
  {
    title: "Search and apply",
    text: "Find jobs that fit you and apply in one click.",
    icon: SearchCheck,
  },
];

export default function Home() {
  return (
    <main className="relative flex-1 overflow-hidden bg-slate-50 dark:bg-[#070b14]">
      <div className="hero-grid absolute inset-0 pointer-events-none" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-80 w-[600px] rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:py-16">
        <div className="text-center">
          {/* Headline */}
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white leading-tight">
            Find a job that{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-400 bg-clip-text text-transparent">
              fits you
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Smart Jobs helps you search open roles, apply in one click, and track
            your application — all in one simple place.
          </p>



          {/* Clear Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:scale-105"
            >
              <Briefcase size={15} />
              <span>Browse All Jobs</span>
              <ArrowRight size={13} />
            </Link>

            <Link
              href="/register?role=recruiter"
              className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-slate-800 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 transition"
            >
              <Building2 size={15} className="text-indigo-500" />
              <span>I&apos;m hiring — Post a Job</span>
            </Link>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-14">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Sparkles size={13} /> How it works
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              Start your job search in 3 simple steps
            </h2>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-md">
                      <Icon size={20} />
                    </span>
                    <span className="text-3xl font-extrabold text-slate-200 dark:text-slate-700">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Small reassurance row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <ClipboardCheck size={14} className="text-emerald-500" /> Track every application you send
            </span>
            <span className="inline-flex items-center gap-1.5">
              <SearchCheck size={14} className="text-blue-500" /> Apply in one click
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UserRound size={14} className="text-indigo-500" /> Free for job seekers
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}

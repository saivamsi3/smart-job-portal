"use client";

import Link from "next/link";
import { ArrowRight, Building2, ShieldCheck, UserRound } from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";

const views = [
  {
    title: "Candidate Dashboard",
    description: "Track applications, upload your resume, and manage your profile.",
    href: "/dashboard/candidate",
    icon: UserRound,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Recruiter Dashboard",
    description: "Post jobs, review applicants, and manage your hiring pipeline.",
    href: "/dashboard/recruiter",
    icon: Building2,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "Admin Portal",
    description: "Monitor platform activity, users, jobs, and applications.",
    href: "/admin/dashboard",
    icon: ShieldCheck,
    gradient: "from-emerald-500 to-teal-600",
  },
];

export default function DashboardPage() {
  const { userName, userRole } = useAuthStore();

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
          Dashboard
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
          Welcome back, {userName}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Choose a view to continue. You are currently signed in as{" "}
          <span className="font-medium capitalize text-slate-900 dark:text-white">
            {userRole}
          </span>
          .
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {views.map((view) => (
          <Link
            key={view.title}
            href={view.href}
            className="glass group animate-fade-in-up flex flex-col rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <span
              className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${view.gradient} text-white shadow-lg`}
            >
              <view.icon size={26} />
            </span>
            <h2 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
              {view.title}
            </h2>
            <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
              {view.description}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition group-hover:gap-3 dark:text-blue-400">
              Open dashboard <ArrowRight size={16} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

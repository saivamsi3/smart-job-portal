import Link from "next/link";
import { PlusCircle, Sparkles } from "lucide-react";

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function DashboardHeader({
  title,
  subtitle,
  actionLabel,
  actionHref,
}: DashboardHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/80 pb-6 dark:border-white/10">
      <div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-3 py-0.5 text-xs font-bold text-blue-600 dark:text-blue-400">
            <Sparkles size={12} /> Dashboard Workspace
          </span>
        </div>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-500/25 transition-all duration-300 hover:shadow-blue-500/40 hover:scale-105 active:scale-95"
        >
          <PlusCircle size={18} />
          <span>{actionLabel}</span>
        </Link>
      )}
    </div>
  );
}

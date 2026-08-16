import type { LucideIcon } from "lucide-react";

interface DashboardCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  gradient?: string;
  hint?: string;
}

export default function DashboardCard({
  label,
  value,
  icon: Icon,
  gradient = "from-blue-500 to-indigo-500",
  hint,
}: DashboardCardProps) {
  return (
    <div className="glass animate-fade-in-up rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-slate-50">
            {value}
          </p>
          {hint ? (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hint}</p>
          ) : null}
        </div>
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}
        >
          <Icon size={20} />
        </span>
      </div>
    </div>
  );
}

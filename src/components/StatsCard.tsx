import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  gradient?: string;
  trend?: string;
  isPositive?: boolean;
}

export default function StatsCard({
  label,
  value,
  icon: Icon,
  gradient = "from-blue-600 to-indigo-600",
  trend,
  isPositive = true,
}: StatsCardProps) {
  return (
    <div className="glass-card-interactive group rounded-3xl p-6 border border-slate-200/80 dark:border-white/10 shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>

          {trend && (
            <div className="mt-2.5 flex items-center gap-1 text-xs font-bold">
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] ${
                  isPositive
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                }`}
              >
                {trend}
              </span>
            </div>
          )}
        </div>

        {Icon && (
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300`}
          >
            <Icon size={22} />
          </span>
        )}
      </div>
    </div>
  );
}

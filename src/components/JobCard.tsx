import Link from "next/link";
import { ArrowRight, Banknote, Briefcase, Building2, Calendar, MapPin, Sparkles } from "lucide-react";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  salary?: number | null;
  description?: string | null;
  href: string;
  createdAt?: string;
  tags?: string[];
}

export default function JobCard({
  title,
  company,
  location,
  salary,
  description,
  href,
  createdAt,
  tags = ["Full Time", "Verified"],
}: JobCardProps) {
  return (
    <div className="glass-card-interactive group relative flex flex-col gap-5 rounded-3xl p-6 border border-slate-200/80 dark:border-white/10 sm:flex-row sm:items-center justify-between">
      <div className="flex items-start gap-4 min-w-0">
        {/* Company Icon Avatar */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
          <Building2 size={26} className="stroke-[2]" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {title}
            </h3>
            {salary && salary >= 18 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <Sparkles size={12} /> Featured
              </span>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 text-slate-900 dark:text-slate-100">
              <Briefcase size={14} className="text-blue-500" /> {company}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-indigo-500" /> {location || "Remote"}
            </span>
            {salary ? (
              <span className="inline-flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                <Banknote size={14} /> {salary} LPA per year
              </span>
            ) : null}
            {createdAt ? (
              <span className="inline-flex items-center gap-1 text-slate-400 font-normal">
                <Calendar size={13} /> {new Date(createdAt).toLocaleDateString()}
              </span>
            ) : null}
          </div>

          {description ? (
            <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {description}
            </p>
          ) : null}

          {/* Tags */}
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-3 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="shrink-0 pt-2 sm:pt-0">
        <Link
          href={href}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:shadow-blue-500/40 hover:scale-105 active:scale-95"
        >
          <span>View &amp; Apply</span>
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

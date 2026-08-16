interface StatusBadgeProps {
  status: string;
}

const statusStyles: Record<string, { bg: string; dot: string }> = {
  Pending: {
    bg: "bg-amber-500/10 text-amber-700 ring-amber-500/30 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  Applied: {
    bg: "bg-sky-500/10 text-sky-700 ring-sky-500/30 dark:text-sky-400",
    dot: "bg-sky-500",
  },
  Shortlisted: {
    bg: "bg-indigo-500/10 text-indigo-700 ring-indigo-500/30 dark:text-indigo-400",
    dot: "bg-indigo-500",
  },
  Selected: {
    bg: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/30 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  Hired: {
    bg: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/30 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  Rejected: {
    bg: "bg-rose-500/10 text-rose-700 ring-rose-500/30 dark:text-rose-400",
    dot: "bg-rose-500",
  },
  Active: {
    bg: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/30 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  Closed: {
    bg: "bg-slate-500/10 text-slate-600 ring-slate-500/30 dark:text-slate-400",
    dot: "bg-slate-400",
  },
  Admin: {
    bg: "bg-purple-500/10 text-purple-700 ring-purple-500/30 dark:text-purple-400",
    dot: "bg-purple-500",
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const item =
    statusStyles[status] ?? {
      bg: "bg-slate-500/10 text-slate-600 ring-slate-500/30 dark:text-slate-400",
      dot: "bg-slate-400",
    };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ring-1 ring-inset backdrop-blur-md ${item.bg}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${item.dot} animate-pulse`} />
      {status}
    </span>
  );
}

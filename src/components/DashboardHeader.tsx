interface DashboardHeaderProps {
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function DashboardHeader({ title, subtitle, actionLabel, actionHref }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Dashboard</p>
        <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
      </div>
      {actionLabel && actionHref ? (
        <a href={actionHref} className="rounded-full bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700">
          {actionLabel}
        </a>
      ) : null}
    </div>
  );
}

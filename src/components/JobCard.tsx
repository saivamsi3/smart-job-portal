interface JobCardProps {
  title: string;
  company: string;
  location: string;
  href: string;
}

export default function JobCard({ title, company, location, href }: JobCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{company}</p>
      <p className="text-sm text-slate-600">{location}</p>
      <a href={href} className="mt-5 inline-flex rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
        View Details
      </a>
    </div>
  );
}

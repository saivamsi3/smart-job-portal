import JobCard from "@/components/JobCard";
import { ensureSchema, query } from "@/lib/db";

export const dynamic = "force-dynamic";

type JobRecord = {
  id: number;
  title: string;
  company: string;
  location: string | null;
};

async function getJobs() {
  try {
    await ensureSchema();
    const { rows } = await query(
      "SELECT id, title, company, location FROM jobs ORDER BY id DESC"
    );
    return rows as JobRecord[];
  } catch (error) {
    console.error("Failed to load jobs", error);
    return [];
  }
}

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">Find Your Dream Job</h1>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <input className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3" placeholder="Search Job" />
        </div>

        <div className="mt-8 grid gap-4">
          {jobs.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
              No jobs have been posted yet.
            </p>
          ) : (
            jobs.map((job) => (
              <JobCard
                key={job.id}
                title={job.title}
                company={job.company}
                location={job.location || "Remote"}
                href={`/jobs/${job.id}`}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}

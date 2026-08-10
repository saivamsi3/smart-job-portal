import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <section className="rounded-2xl bg-white p-10 shadow-sm ring-1 ring-slate-200">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Smart Job Portal
          </p>
          <h1 className="text-4xl font-bold sm:text-5xl">
            Find jobs, manage applications, and grow your hiring workflow.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            This starter project is built with Next.js, PostgreSQL, and pg so you can expand it into a full recruitment platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/jobs" className="rounded-full bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700">
              Browse Jobs
            </Link>
            <Link href="/login" className="rounded-full border border-slate-300 px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-100">
              Login
            </Link>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {[
            { title: "For Candidates", text: "Create an account, apply, and track opportunities in one place." },
            { title: "For Recruiters", text: "Post jobs and review applications from a central dashboard." },
            { title: "PostgreSQL Ready", text: "Database connections are set up through pg with environment-based configuration." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

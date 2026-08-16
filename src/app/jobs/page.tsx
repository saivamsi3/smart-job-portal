"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Banknote,
  Briefcase,
  Building2,
  Clock,
  Filter,
  MapPin,
  Search,
  SearchX,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import JobCard from "@/components/JobCard";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string | null;
  salary: number | null;
  description: string | null;
  created_at?: string;
};

const fallbackJobs: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Engineer (React/Next.js)",
    company: "Acme Labs",
    location: "Remote",
    salary: 22,
    description: "Build cutting-edge user interfaces and real-time dashboards with React 19, Next.js App Router, and Tailwind CSS.",
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Backend Platform Architect",
    company: "Northwind Systems",
    location: "New York",
    salary: 28,
    description: "Design high-performance distributed microservices, GraphQL APIs, and PostgreSQL database architectures.",
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Lead Product Designer (UI/UX)",
    company: "Pixelworks Studio",
    location: "Bengaluru",
    salary: 18,
    description: "Shape the design language and end-to-end user experiences for enterprise SaaS and mobile applications.",
    created_at: new Date().toISOString(),
  },
  {
    id: 4,
    title: "Staff Data Scientist (AI / ML)",
    company: "Datamind AI",
    location: "San Francisco",
    salary: 35,
    description: "Develop generative AI models, fine-tune LLMs, and build intelligent recommendation pipelines for millions of users.",
    created_at: new Date().toISOString(),
  },
  {
    id: 5,
    title: "Cloud Infrastructure & DevOps Lead",
    company: "Cloudsphere Tech",
    location: "Remote",
    salary: 24,
    description: "Manage AWS/GCP cloud environments, Kubernetes clusters, CI/CD pipelines, and zero-downtime deployments.",
    created_at: new Date().toISOString(),
  },
  {
    id: 6,
    title: "Head of People & Operations",
    company: "GrowthCorp International",
    location: "Mumbai",
    salary: 16,
    description: "Drive talent acquisition, culture, onboarding programs, and global team expansion initiatives.",
    created_at: new Date().toISOString(),
  },
];

const locations = ["All Locations", "Remote", "Bengaluru", "New York", "San Francisco", "Mumbai"];
const salaryRanges = [
  { label: "Any Salary", min: 0, max: Infinity },
  { label: "Up to 15 LPA", min: 0, max: 15 },
  { label: "15 - 25 LPA", min: 15, max: 25 },
  { label: "25+ LPA", min: 25, max: Infinity },
];

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [salaryIndex, setSalaryIndex] = useState(0);
  const [sort, setSort] = useState<"newest" | "salary">("newest");

  useEffect(() => {
    let cancelled = false;
    async function loadJobs() {
      try {
        const res = await fetch("/api/jobs");
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        const list = data.jobs ?? data;
        if (!cancelled) setJobs(list.length > 0 ? list : fallbackJobs);
      } catch {
        if (!cancelled) setJobs(fallbackJobs);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadJobs();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const range = salaryRanges[salaryIndex];
    let list = jobs.filter((job) => {
      const matchesQuery =
        !query ||
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.company.toLowerCase().includes(query.toLowerCase());
      const matchesLocation =
        location === "All Locations" || (job.location ?? "Remote") === location;
      const matchesSalary =
        (job.salary ?? 0) >= range.min && (job.salary ?? 0) <= range.max;
      return matchesQuery && matchesLocation && matchesSalary;
    });

    list = [...list].sort((a, b) =>
      sort === "newest"
        ? new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime()
        : (b.salary ?? 0) - (a.salary ?? 0)
    );
    return list;
  }, [jobs, query, location, salaryIndex, sort]);

  const activeFilterCount =
    (query ? 1 : 0) + (location !== "All Locations" ? 1 : 0) + (salaryIndex !== 0 ? 1 : 0);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070b14]">
      {/* Header section with ambient glow */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/40 pb-12 pt-16 dark:border-white/10 dark:bg-slate-900/40 backdrop-blur-md">
        <div className="hero-grid absolute inset-0 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-400">
              <Sparkles size={14} /> Job Search
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Browse Jobs
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Search open roles, see the details, and apply in one click. Use the
              search box below or browse all listings.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="mt-8 glass-card rounded-3xl p-4 border border-slate-200/80 dark:border-white/10 shadow-xl">
            <div className="grid gap-3 md:grid-cols-[1fr_200px_200px_180px]">
              {/* Search Query Input */}
              <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 dark:bg-slate-800/90 border border-slate-200/60 dark:border-white/5">
                <Search size={18} className="text-blue-500 shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
                  placeholder="Search jobs by title or company..."
                />
                {query && (
                  <button onClick={() => setQuery("")} className="text-slate-400 hover:text-slate-600">
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Location Select */}
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-200 cursor-pointer"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>

              {/* Salary Select */}
              <select
                value={salaryIndex}
                onChange={(e) => setSalaryIndex(Number(e.target.value))}
                className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-200 cursor-pointer"
              >
                {salaryRanges.map((range, i) => (
                  <option key={range.label} value={i}>
                    {range.label}
                  </option>
                ))}
              </select>

              {/* Sort Order */}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as "newest" | "salary")}
                className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-200 cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="salary">Highest Salary</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Jobs Listing Container */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              {loading ? (
                "Loading jobs..."
              ) : (
                <span>
                  <strong className="text-slate-900 dark:text-white">{filtered.length}</strong> job{filtered.length === 1 ? "" : "s"} found
                </span>
              )}
            </p>
          </div>

          {activeFilterCount > 0 && (
            <button
              onClick={() => {
                setQuery("");
                setLocation("All Locations");
                setSalaryIndex(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 text-xs font-bold text-rose-600 transition hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400"
            >
              <X size={14} /> Clear {activeFilterCount} filter{activeFilterCount > 1 ? "s" : ""}
            </button>
          )}
        </div>

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass-card relative h-40 overflow-hidden rounded-3xl p-6 border border-slate-200/80 dark:border-white/10">
                <div className="shimmer absolute inset-0" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          /* Empty state */
          <div className="glass-card rounded-3xl p-16 text-center border border-slate-200/80 dark:border-white/10">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
              <SearchX size={44} />
            </div>
            <h3 className="mt-6 text-2xl font-extrabold text-slate-900 dark:text-white">
              No jobs found
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              We couldn&apos;t find any jobs matching your search. Try a different
              keyword or clear the filters below.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setLocation("All Locations");
                setSalaryIndex(0);
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105"
            >
              <SlidersHorizontal size={16} /> Reset All Filters
            </button>
          </div>
        ) : (
          /* Job Cards Grid */
          <div className="grid gap-5">
            {filtered.map((job) => (
              <JobCard
                key={job.id}
                title={job.title}
                company={job.company}
                location={job.location ?? "Remote"}
                salary={job.salary}
                description={job.description}
                createdAt={job.created_at}
                href={`/jobs/${job.id}`}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

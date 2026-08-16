import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  Rocket,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const values = [
  {
    icon: Rocket,
    title: "Innovation First",
    text: "Building AI-driven skill matching to make recruitment instant and transparent.",
  },
  {
    icon: Users,
    title: "Candidate-Centric",
    text: "Empowering candidates with real-time status tracking and simple workflows.",
  },
  {
    icon: Target,
    title: "Precision Matching",
    text: "Pairing high-growth companies with the exact talent profile they need.",
  },
  {
    icon: HeartHandshake,
    title: "Fairness & Integrity",
    text: "Skills-first evaluation ensuring equal visibility for every applicant.",
  },
];

const stats = [
  { value: "2024", label: "Established" },
  { value: "45,000+", label: "Job Seekers" },
  { value: "2,500+", label: "Employers" },
  { value: "98.4%", label: "Match Rate" },
];

export default function AboutPage() {
  return (
    <main className="relative flex-1 flex flex-col justify-center items-center overflow-hidden bg-slate-50 px-4 py-4 sm:py-6 dark:bg-[#070b14]">
      {/* Background ambient lighting */}
      <div className="hero-grid absolute inset-0 pointer-events-none" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-80 w-[600px] rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-4xl text-center my-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-400 backdrop-blur-md">
          <Sparkles size={13} />
          <span>About SmartJobs</span>
        </div>

        {/* Heading */}
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white leading-tight">
          Connecting global talent with{" "}
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-400 bg-clip-text text-transparent">
            world-class companies
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-2 max-w-xl text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          SmartJobs is a next-generation recruitment portal eliminating hiring friction for candidates and recruiters alike.
        </p>

        {/* Metrics Banner */}
        <div className="mt-5 mx-auto max-w-3xl glass-card grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl p-3.5 border border-slate-200/80 dark:border-white/10 shadow-lg">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-lg sm:text-xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Core Values Grid */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto text-left">
          {values.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="glass-card rounded-2xl p-3.5 border border-slate-200/80 dark:border-white/10"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                  <Icon size={16} />
                </div>
                <h3 className="mt-2 text-xs font-bold text-slate-900 dark:text-white">
                  {val.title}
                </h3>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {val.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="mt-6">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition hover:scale-105"
          >
            <span>Get Started Free</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </main>
  );
}

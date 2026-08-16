"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Banknote,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  FileUp,
  Globe,
  MapPin,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";
import { useAuthStore } from "@/lib/auth-store";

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
  { id: 1, title: "Senior Frontend Engineer (React/Next.js)", company: "Acme Labs", location: "Remote", salary: 22, description: "Build cutting-edge user interfaces and real-time dashboards with React 19, Next.js App Router, and Tailwind CSS. You will collaborate directly with product design and backend engineering teams to ship high-impact features to global users." },
  { id: 2, title: "Backend Platform Architect", company: "Northwind Systems", location: "New York", salary: 28, description: "Develop scalable APIs, distributed backend systems, and database models. You will own architecture decisions and drive platform security, speed, and reliability." },
  { id: 3, title: "Lead Product Designer (UI/UX)", company: "Pixelworks Studio", location: "Bengaluru", salary: 18, description: "Design delightful web and mobile application experiences. Conduct user research, build high-fidelity Figma prototypes, and define the modern design system." },
  { id: 4, title: "Staff Data Scientist (AI / ML)", company: "Datamind AI", location: "San Francisco", salary: 35, description: "Turn high-volume data into business decisions with ML models, AI pipelines, and predictive analytics." },
  { id: 5, title: "Cloud Infrastructure & DevOps Lead", company: "Cloudsphere Tech", location: "Remote", salary: 24, description: "Own CI/CD pipelines, Kubernetes container orchestration, and cloud security across AWS and GCP infrastructure." },
  { id: 6, title: "Head of People & Operations", company: "GrowthCorp International", location: "Mumbai", salary: 16, description: "Lead talent acquisition, recruiter management, candidate onboarding, and company culture strategy." },
];

export default function JobDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user, isLoggedIn } = useAuthStore();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeName, setResumeName] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [submitting, setSubmitting] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    setCandidateName(user?.name ?? "");
  }, [user?.name]);

  useEffect(() => {
    async function fetchJob() {
      try {
        const response = await fetch(`/api/jobs/${params.id}`);
        if (!response.ok) throw new Error("Job not found");
        const data = await response.json();
        setJob(data);
      } catch {
        const fallback = fallbackJobs.find((j) => j.id === Number(params.id));
        if (fallback) {
          setJob(fallback);
        } else {
          setError("Job listing not found.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchJob();
  }, [params.id]);

  async function handleApply(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isLoggedIn) {
      router.push(`/login?next=${encodeURIComponent(`/jobs/${params.id}`)}`);
      return;
    }
    setSubmitting(true);
    setMessage("");

    try {
      let resumeUrl: string | null = null;

      if (resumeFile) {
        try {
          const formData = new FormData();
          formData.append("file", resumeFile);
          const uploadResponse = await fetch("/api/upload", {
            method: "POST",
            body: formData,
          });
          if (uploadResponse.ok) {
            const uploadData = await uploadResponse.json();
            resumeUrl = uploadData.fileName;
          }
        } catch {
          // resume upload is optional; continue with application
        }
      }

      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: Number(params.id),
          resume: resumeUrl,
          title: job?.title ?? "Unknown",
        }),
      });

      if (response.ok) {
        setMessage("Your application has been submitted! You can track its status in real-time on your dashboard.");
        setMessageType("success");
        setApplied(true);
      } else if (response.status === 401) {
        router.push(`/login?next=${encodeURIComponent(`/jobs/${params.id}`)}`);
      } else if (response.status === 409) {
        setMessage("You have already submitted an application for this role.");
        setMessageType("error");
      } else {
        setMessage("Unable to process application right now. Please try again.");
        setMessageType("error");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 dark:bg-[#070b14] flex items-center justify-center">
        <Loader label="Fetching job overview..." />
      </main>
    );
  }

  if (error || !job) {
    return (
      <main className="min-h-screen bg-slate-50 dark:bg-[#070b14] py-16 px-4">
        <div className="mx-auto max-w-xl text-center glass-card rounded-3xl p-12 border border-slate-200/80 dark:border-white/10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Job Position Not Found</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">The listing you are looking for may have been closed or removed.</p>
          <Link
            href="/jobs"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 font-bold text-white shadow-md hover:scale-105 transition"
          >
            <ArrowLeft size={16} /> Browse All Positions
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070b14] pb-24">
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        {/* Back Link */}
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-white mb-6"
        >
          <ArrowLeft size={16} /> Back to job listings
        </Link>

        {/* Main Grid */}
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Job Details Column */}
          <div className="space-y-6">
            {/* Header Card */}
            <div className="glass-card rounded-3xl p-8 border border-slate-200/80 dark:border-white/10 shadow-xl">
              <div className="flex flex-wrap items-start gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-blue-500/25">
                  <Building2 size={32} />
                </div>
                <div className="min-w-0 flex-1">
                  <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {job.title}
                  </h1>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 text-slate-900 dark:text-slate-100">
                      <Briefcase size={16} className="text-blue-500" /> {job.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={16} className="text-indigo-500" /> {job.location ?? "Remote"}
                    </span>
                    {job.salary ? (
                      <span className="inline-flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                        <Banknote size={16} /> {job.salary} LPA per year
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <StatusBadge status="Active" />
                    <StatusBadge status="Full-time" />
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      <ShieldCheck size={13} /> Verified Employer
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description Card */}
            <div className="glass-card rounded-3xl p-8 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  About the Role
                </h2>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {job.description}
                </p>
              </div>

              <hr className="border-slate-200/80 dark:border-white/10" />

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Key Qualifications &amp; Skills
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  {[
                    "Proven professional track record in relevant industry domains",
                    "Strong problem solving mindset and collaboration capability",
                    "Proficiency with modern technology stacks and tools",
                    "Ability to manage timelines and deliver customer impact",
                  ].map((req, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <hr className="border-slate-200/80 dark:border-white/10" />

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Perks &amp; Benefits
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {["🏥 Health Insurance", "🏠 Remote Work Options", "🌴 Flexible Paid Leave", "🚀 Learning Budget"].map((benefit) => (
                    <div key={benefit} className="rounded-xl border border-slate-200/80 bg-white/50 p-3 dark:border-white/5 dark:bg-slate-800/50">
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Apply Side Panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-white/10 shadow-2xl">
              {applied ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Application Submitted!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {message}
                  </p>
                  <div className="pt-4 flex flex-col gap-2.5">
                    <Link
                      href="/dashboard/candidate/applications"
                      className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-center text-sm font-bold text-white shadow-lg transition hover:scale-[1.02]"
                    >
                      Track Application Status
                    </Link>
                    <Link
                      href="/jobs"
                      className="rounded-2xl border border-slate-200 bg-white py-3.5 text-center text-sm font-bold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      Browse More Jobs
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 border-b border-slate-200/80 dark:border-white/10 pb-4">
                    <Sparkles size={18} className="text-blue-500" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Apply for this Position
                    </h3>
                  </div>

                  <form onSubmit={handleApply} className="mt-6 space-y-5">
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={candidateName}
                        onChange={(e) => setCandidateName(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                        placeholder="e.g. John Doe"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Resume Document (optional)
                      </label>

                      <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50 p-6 text-center transition hover:border-blue-500 dark:border-white/15 dark:bg-slate-800/40">
                        {resumeName ? (
                          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                            <FileText size={24} />
                            <span className="text-xs font-bold truncate max-w-[200px]">{resumeName}</span>
                          </div>
                        ) : (
                          <>
                            <FileUp size={30} className="text-blue-500 group-hover:scale-110 transition-transform" />
                            <span className="mt-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                              Upload Resume File
                            </span>
                            <span className="mt-1 text-[11px] text-slate-400">PDF, DOCX up to 5MB</span>
                          </>
                        )}
                        <input
                          type="file"
                          className="hidden"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => {
                            const file = e.target.files?.[0] ?? null;
                            setResumeFile(file);
                            setResumeName(file?.name ?? "");
                          }}
                        />
                      </label>
                      <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        A resume helps recruiters learn about you, but you can still apply without one.
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 py-4 font-bold text-white shadow-xl shadow-blue-500/25 transition-all duration-300 hover:shadow-blue-500/40 hover:scale-[1.02] disabled:opacity-50"
                    >
                      <Upload size={18} />
                      <span>{submitting ? "Submitting Application..." : "Submit One-Click Application"}</span>
                    </button>

                    <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
                      Takes less than a minute. You can track your application status from your dashboard.
                    </p>
                  </form>

                  {message && (
                    <p
                      className={`mt-4 rounded-2xl border p-4 text-xs font-semibold ${
                        messageType === "success"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400"
                          : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400"
                      }`}
                    >
                      {message}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

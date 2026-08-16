"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Briefcase } from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";

type Application = {
  id: number;
  job_id: number;
  candidate_name: string;
  resume: string | null;
  title: string;
  status: string;
  created_at: string;
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { isLoggedIn } = useAuthStore();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }

    let cancelled = false;
    async function loadApplications() {
      try {
        const res = await fetch("/api/applications");
        const data = await res.json();
        if (!cancelled) setApplications(data);
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadApplications();
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn, router]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 dark:bg-[#0b1120]">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              Applications
            </p>
            <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
              Your submitted applications
            </h1>
          </div>
          <Link
            href="/dashboard/candidate"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Back to Dashboard <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-8 space-y-4">
          {loading ? (
            <Loader label="Loading applications..." />
          ) : applications.length === 0 ? (
            <div className="glass rounded-2xl p-16 text-center">
              <Briefcase size={48} className="mx-auto text-slate-400" />
              <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
                No applications yet
              </h2>
              <Link
                href="/jobs"
                className="mt-6 inline-flex rounded-full gradient-bg px-6 py-3 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition hover:opacity-90"
              >
                Browse Jobs
              </Link>
            </div>
          ) : (
            applications.map((application) => (
              <div
                key={application.id}
                className="glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6"
              >
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {application.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Applied {new Date(application.created_at).toLocaleDateString()}
                  </p>
                </div>
                <StatusBadge status={application.status} />
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

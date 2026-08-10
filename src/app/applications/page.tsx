"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";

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
  const router = useRouter();
  const { isLoggedIn } = useAuthStore();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }

    async function loadApplications() {
      const res = await fetch("/api/applications");
      const data = await res.json();
      setApplications(data);
    }

    loadApplications();
  }, [isLoggedIn, router]);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Applications</p>
            <h1 className="text-3xl font-bold text-slate-900">Your submitted applications</h1>
          </div>
          <Link href="/dashboard" className="text-sm font-medium text-slate-700 hover:text-blue-600">
            Back to Dashboard
          </Link>
        </div>

        <div className="mt-8 grid gap-4">
          {applications.map((application) => (
            <div key={application.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{application.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">Status: {application.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

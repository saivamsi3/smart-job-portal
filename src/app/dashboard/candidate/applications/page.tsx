"use client";

import { useEffect, useState } from "react";

type Application = {
  id: number;
  job_id: number;
  candidate_name: string;
  resume: string | null;
  title: string;
  status: string;
  created_at: string;
};

export default function CandidateApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    async function loadApplications() {
      const response = await fetch("/api/applications");
      const data = await response.json();
      setApplications(data);
    }

    loadApplications();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">My Applications</h1>

        <div className="mt-8 space-y-4">
          {applications.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
              No applications yet.
            </p>
          ) : (
            applications.map((application) => (
              <div key={application.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h2 className="text-xl font-semibold text-slate-900">{application.title}</h2>
                <p className="mt-2 text-sm text-slate-600">Status : {application.status}</p>
                <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-4">
                  <p className="text-sm font-medium text-slate-700">Resume</p>
                  <p className="mt-1 text-sm text-slate-500">{application.resume ?? "No resume uploaded"}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

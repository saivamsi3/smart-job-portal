"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Applicant = {
  id: number;
  job_id: number;
  candidate_name: string;
  resume: string | null;
  title: string;
  status: string;
  created_at: string;
};

export default function RecruiterApplicantsPage() {
  const [applicants, setApplicants] = useState<Applicant[]>([]);

  useEffect(() => {
    async function loadApplicants() {
      const response = await fetch("/api/applications");
      const data = await response.json();
      setApplicants(data);
    }

    loadApplicants();
  }, []);

  async function updateStatus(id: number, status: string) {
    const response = await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (response.ok) {
      setApplicants((current) =>
        current.map((app) => (app.id === id ? { ...app, status } : app))
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">Applicants</h1>

        <div className="mt-8 space-y-4">
          {applicants.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
              No applicants yet.
            </p>
          ) : (
            applicants.map((applicant) => (
              <div key={applicant.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{applicant.candidate_name}</h3>
                    <p className="mt-1 text-sm text-slate-600">{applicant.title}</p>
                    <p className="mt-1 text-sm text-slate-500">Applied: {new Date(applicant.created_at).toLocaleDateString()}</p>
                    {applicant.resume ? (
                      <p className="mt-1 text-sm text-blue-600">Resume: {applicant.resume}</p>
                    ) : null}
                    <p className="mt-1 text-sm text-slate-600">Status: {applicant.status}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStatus(applicant.id, "Selected")}
                      className="rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => updateStatus(applicant.id, "Rejected")}
                      className="rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-8">
          <Link href="/dashboard/recruiter" className="text-sm font-medium text-blue-600 hover:underline">
            Back to Recruiter Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
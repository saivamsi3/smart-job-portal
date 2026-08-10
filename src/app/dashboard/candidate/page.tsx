"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ApplicationSummary = {
  id: number;
  title: string;
  status: string;
};

export default function CandidateDashboard() {
  const [applications, setApplications] = useState<ApplicationSummary[]>([]);

  useEffect(() => {
    async function loadApplications() {
      const response = await fetch("/api/applications");
      const data = await response.json();
      setApplications(data);
    }

    loadApplications();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Candidate Dashboard</h1>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow">
            <h2 className="text-gray-500">Total Applications</h2>
            <p className="text-3xl font-bold mt-2">{applications.length}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <h2 className="text-gray-500">Pending</h2>
            <p className="text-3xl font-bold mt-2">{applications.filter((item) => item.status === "Pending").length}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <h2 className="text-gray-500">Selected</h2>
            <p className="text-3xl font-bold mt-2 text-green-600">{applications.filter((item) => item.status === "Accepted").length}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <h2 className="text-gray-500">Rejected</h2>
            <p className="text-3xl font-bold mt-2 text-red-600">{applications.filter((item) => item.status === "Rejected").length}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>

          <div className="flex gap-4 flex-wrap">
            <Link href="/jobs" className="bg-blue-600 text-white px-5 py-3 rounded-lg">Browse Jobs</Link>
            <Link href="/dashboard/candidate/applications" className="bg-green-600 text-white px-5 py-3 rounded-lg">My Applications</Link>
            <Link href="/profile" className="bg-purple-600 text-white px-5 py-3 rounded-lg">My Profile</Link>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">Recent Applications</h2>

          <div className="space-y-4">
            {applications.length === 0 ? (
              <p className="text-sm text-slate-600">No applications yet.</p>
            ) : (
              applications.map((application) => (
                <div key={application.id} className="border p-4 rounded-lg">
                  <h3 className="font-semibold">{application.title}</h3>
                  <p className="text-gray-500">Job application</p>
                  <span className="text-blue-600 font-medium">{application.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

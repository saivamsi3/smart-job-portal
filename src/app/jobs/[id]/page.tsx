"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string | null;
  salary: number | null;
  description: string | null;
};

export default function JobDetailsPage() {
  const params = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeName, setResumeName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchJob() {
      try {
        const response = await fetch(`/api/jobs/${params.id}`);
        if (!response.ok) {
          throw new Error("Job not found");
        }
        const data = await response.json();
        setJob(data);
      } catch {
        setError("Failed to load job details.");
      } finally {
        setLoading(false);
      }
    }

    fetchJob();
  }, [params.id]);

  async function handleApply(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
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
          setMessage("Resume upload failed, but application was still submitted.");
        }
      }

      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobId: Number(params.id),
          candidateName,
          resume: resumeUrl,
          title: job?.title ?? "Unknown",
          status: "Applied",
        }),
      });

      if (response.ok) {
        setMessage("Application submitted successfully.");
        setCandidateName("");
        setResumeFile(null);
        setResumeName("");
      } else {
        setMessage("Unable to submit your application right now.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <p className="text-slate-600">Loading job details...</p>
        </div>
      </main>
    );
  }

  if (error || !job) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <p className="text-slate-600">{error || "Job not found."}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">{job.title}</h1>
        <p className="mt-3 text-lg text-slate-600">{job.company}</p>
        <p className="mt-2 text-sm text-slate-500">{job.location ?? "Remote"}</p>

        {job.salary ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Salary</h2>
            <p className="mt-2 text-slate-600">{job.salary} LPA</p>
          </div>
        ) : null}

        {job.description ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Description</h2>
            <p className="mt-2 whitespace-pre-line text-slate-600">{job.description}</p>
          </div>
        ) : null}

        <form onSubmit={handleApply} className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <label className="block text-sm font-medium text-slate-700">Your Name</label>
          <input
            type="text"
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            required
          />
          <label className="block text-sm font-medium text-slate-700 mt-4">Resume</label>
          <input
            type="file"
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
            accept=".pdf,.doc,.docx"
            onChange={(e) => {
              const file = e.target.files?.[0] ?? null;
              setResumeFile(file);
              setResumeName(file?.name ?? "");
            }}
          />
          {resumeName ? (
            <p className="mt-2 text-sm text-slate-500">Selected: {resumeName}</p>
          ) : null}
          <button
            type="submit"
            className="mt-5 rounded-full bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Apply Now"}
          </button>
        </form>

        {message ? <p className="mt-4 text-sm text-slate-600">{message}</p> : null}
      </div>
    </main>
  );
}
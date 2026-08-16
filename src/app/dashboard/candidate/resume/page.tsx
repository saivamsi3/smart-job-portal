"use client";

import { useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
  FileText,
  FileUp,
  Info,
  Loader2,
  Printer,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { ResumeSheet, type ResumeData } from "@/components/ResumeSheet";

type UploadedResume = {
  id: number;
  name: string;
  size: string;
  uploadedAt: string;
  current: boolean;
};

const seedResumes: UploadedResume[] = [
  {
    id: 1,
    name: "Jane_Doe_Resume_2026.pdf",
    size: "248 KB",
    uploadedAt: "12 Aug 2026",
    current: true,
  },
];

const initialDetails = {
  name: "Jane Doe",
  title: "Frontend Developer",
  email: "jane.doe@example.com",
  phone: "+91 98765 43210",
  location: "Bengaluru, India",
  summary:
    "Frontend developer with 4+ years of experience building responsive web applications with React and Next.js.",
  skills: "React, Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL",
};

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100";

export default function CandidateResumePage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [resumes, setResumes] = useState<UploadedResume[]>(seedResumes);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [details, setDetails] = useState(initialDetails);

  function handleFiles(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;
    setUploading(true);

    setTimeout(() => {
      const sizeInKb = (file.size / 1024).toFixed(0);
      const newResume: UploadedResume = {
        id: Date.now(),
        name: file.name,
        size: `${sizeInKb} KB`,
        uploadedAt: new Date().toLocaleDateString(undefined, {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        current: true,
      };
      setResumes((prev) =>
        prev.map((r) => ({ ...r, current: false })).concat(newResume)
      );
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }, 1400);
  }

  function removeResume(id: number) {
    setResumes((prev) => prev.filter((r) => r.id !== id));
  }

  const resumeData: Partial<ResumeData> = {
    ...details,
    skills: details.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Resume
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
            Upload &amp; download your resume
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Upload a PDF for applications, or build a printable resume to
            download as a PDF.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upload */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Upload resume
          </h2>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              handleFiles(e.dataTransfer.files);
            }}
            onClick={() => inputRef.current?.click()}
            className={`mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
              dragOver
                ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10"
                : "border-slate-300 hover:border-blue-500 dark:border-slate-600"
            }`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-bg text-white shadow-lg">
              <FileUp size={26} />
            </span>
            <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
              {uploading ? "Uploading..." : "Drag & drop your resume here"}
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              or <span className="font-medium text-blue-600 dark:text-blue-400">browse files</span> — PDF, DOC or DOCX, max 5MB
            </p>
            {uploading ? (
              <Loader2 size={22} className="mt-3 animate-spin text-blue-600 dark:text-blue-400" />
            ) : null}
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>

          <div className="mt-5 space-y-3">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-800/50"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                  <FileText size={22} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-semibold text-slate-900 dark:text-white">
                      {resume.name}
                    </p>
                    {resume.current ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/30">
                        <CheckCircle2 size={12} /> Current
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {resume.size} • Uploaded {resume.uploadedAt}
                  </p>
                </div>
                <button
                  onClick={() => removeResume(resume.id)}
                  className="flex items-center gap-1.5 rounded-full border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:border-rose-500 hover:text-rose-600 dark:border-slate-600 dark:text-slate-300"
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            ))}
          </div>

          <p className="mt-5 flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
            <Info size={14} className="mt-0.5 shrink-0" />
            Your most recent resume is attached to new job applications.
          </p>
        </div>

        {/* Personal details */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Resume details
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            These details appear on your printable resume below.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Full name
              </label>
              <input
                value={details.name}
                onChange={(e) => setDetails({ ...details, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Job title
              </label>
              <input
                value={details.title}
                onChange={(e) => setDetails({ ...details, title: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Email
              </label>
              <input
                value={details.email}
                onChange={(e) => setDetails({ ...details, email: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Phone
              </label>
              <input
                value={details.phone}
                onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Location
              </label>
              <input
                value={details.location}
                onChange={(e) => setDetails({ ...details, location: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Profile summary
              </label>
              <textarea
                value={details.summary}
                onChange={(e) => setDetails({ ...details, summary: e.target.value })}
                rows={3}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Skills <span className="text-slate-400">(comma separated)</span>
              </label>
              <input
                value={details.skills}
                onChange={(e) => setDetails({ ...details, skills: e.target.value })}
                className={inputClass}
                placeholder="React, TypeScript, Node.js"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Preview + download */}
      <div className="glass rounded-2xl p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Resume preview
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Choose “Save as PDF” in the print dialog to download your resume.
            </p>
          </div>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full gradient-bg px-6 py-3 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition hover:opacity-90"
          >
            <Download size={16} /> Download / Print as PDF
          </button>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl bg-slate-100 p-4 sm:p-6 dark:bg-slate-900">
          <ResumeSheet data={resumeData} />
        </div>
      </div>

      {/* Privacy note */}
      <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 px-5 py-4 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
        <ShieldCheck size={18} className="mt-0.5 shrink-0" />
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          Your resume is stored securely and only shared with recruiters when
          you apply for a job.
          <span className="inline-flex items-center gap-1 text-xs opacity-80">
            <Printer size={14} /> Tip: printing works best in light mode.
          </span>
        </p>
      </div>
    </div>
  );
}

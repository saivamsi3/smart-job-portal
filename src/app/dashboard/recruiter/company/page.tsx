"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Globe2,
  Save,
  Tags,
} from "lucide-react";

const industries = [
  "Technology",
  "Finance",
  "Healthcare",
  "Education",
  "Retail",
  "Manufacturing",
  "Media",
  "Consulting",
];

export default function CompanyProfilePage() {
  const [form, setForm] = useState({
    companyName: "",
    industry: "Technology",
    website: "",
    description: "",
  });
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/company");
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        if (cancelled || !data.company) return;
        setForm({
          companyName: data.company.name ?? "",
          industry: data.company.industry ?? "Technology",
          website: data.company.website ?? "",
          description: data.company.description ?? "",
        });
      } catch {
        // fall back to empty form
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaved(false);
    setSaveError("");

    const res = await fetch("/api/company", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.companyName,
        industry: form.industry,
        website: form.website,
        description: form.description,
      }),
    }).catch(() => null);

    if (res?.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } else {
      setSaveError("Failed to save company profile. Please try again.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100";

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
          Company Profile
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
          Your company
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          This information is shown on every job you post.
        </p>
      </div>

      {saved ? (
        <div className="animate-fade-in-up flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
          <CheckCircle2 size={18} />
          Company profile saved successfully.
        </div>
      ) : null}

      {saveError ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400">
          {saveError}
        </div>
      ) : null}

      {/* Preview */}
      <div className="glass flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl gradient-bg text-xl font-bold text-white shadow-lg">
          {(form.companyName || "A").charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {form.companyName || "Your company name"}
          </h2>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <Building2 size={14} /> {form.industry}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400">
            <Globe2 size={14} /> {form.website}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass rounded-2xl p-6">
        <div className="flex items-center gap-2">
          <Building2 size={18} className="text-blue-600 dark:text-blue-400" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Company details
          </h2>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Company name
            </label>
            <input
              required
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              className={inputClass}
              placeholder="Acme Labs"
            />
          </div>
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
              <Tags size={14} /> Industry
            </label>
            <select
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              className={inputClass}
            >
              {industries.map((ind) => (
                <option key={ind}>{ind}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Website
            </label>
            <input
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className={inputClass}
              placeholder="https://company.com"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Company description
            </label>
            <textarea
              rows={5}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              placeholder="Tell candidates what your company does..."
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 inline-flex items-center gap-2 rounded-full gradient-bg px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition hover:opacity-90"
        >
          <Save size={16} /> Save Company Profile
        </button>
      </form>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  BadgeCheck,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Phone,
  Save,
  Sparkles,
  UserRound,
  Wrench,
} from "lucide-react";

const skillOptions = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Tailwind CSS",
  "Figma",
  "AWS",
  "Docker",
];

export default function CandidateProfilePage() {
  const [form, setForm] = useState({
    phone: "",
    location: "",
    education: "",
    experience: "",
  });
  const [skills, setSkills] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/candidate/profile");
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        if (cancelled) return;
        const p = data.profile;
        if (p) {
          setForm({
            phone: p.phone ?? "",
            location: p.location ?? "",
            education: p.education ?? "",
            experience: p.experience ?? "",
          });
          setSkills(Array.isArray(p.skills) ? p.skills : []);
        }
      } catch {
        // profile fetch is optional; fall back to empty form
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  function toggleSkill(skill: string) {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaved(false);
    setSaveError("");

    const res = await fetch("/api/candidate/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, skills }),
    }).catch(() => null);

    if (res?.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } else {
      setSaveError("Failed to save profile. Please try again.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100";

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
          Candidate Profile
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Keep your profile up to date to get better job matches.
        </p>
      </div>

      {saved ? (
        <div className="animate-fade-in-up flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
          <CheckCircle2 size={18} />
          Profile saved successfully.
        </div>
      ) : null}

      {saveError ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400">
          {saveError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-2">
        {/* Contact */}
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <UserRound size={18} className="text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Contact Information
            </h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                <Phone size={14} /> Phone number
              </label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
                placeholder="+91 98765 43210"
              />
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                <MapPin size={14} /> Location
              </label>
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className={inputClass}
                placeholder="Bengaluru, India"
              />
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <Wrench size={18} className="text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Skills
            </h2>
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Select the skills you&apos;re proficient in.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {skillOptions.map((skill) => {
              const active = skills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    active
                      ? "gradient-bg text-white shadow-lg shadow-blue-600/25"
                      : "border border-slate-300 text-slate-600 hover:border-blue-500 hover:text-blue-600 dark:border-slate-600 dark:text-slate-300"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        {/* Experience */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <BadgeCheck size={18} className="text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Work Experience
            </h2>
          </div>
          <label className="mt-4 mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Years of experience
          </label>
          <select
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
            className={inputClass}
          >
            <option value="">Select experience</option>
            {["0-1", "1-3", "3-5", "5-8", "8-12", "12+"].map((yr) => (
              <option key={yr} value={yr}>
                {yr} years
              </option>
            ))}
          </select>
          <p className="mt-3 flex items-start gap-2 rounded-xl bg-slate-100 px-4 py-3 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            <Sparkles size={14} className="mt-0.5 shrink-0 text-blue-500" />
            A complete experience section improves your match score with
            recruiters.
          </p>
        </div>

        {/* Education */}
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <GraduationCap size={18} className="text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Education
            </h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Highest degree
              </label>
              <input
                value={form.education}
                onChange={(e) => setForm({ ...form, education: e.target.value })}
                className={inputClass}
                placeholder="B.Tech in Computer Science"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                University / Institute
              </label>
              <input className={inputClass} placeholder="Example University" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full gradient-bg px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition hover:opacity-90"
          >
            <Save size={16} /> Save Profile
          </button>
        </div>
      </form>
    </div>
  );
}

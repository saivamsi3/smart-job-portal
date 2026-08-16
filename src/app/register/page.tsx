"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  ArrowLeft,
  Building2,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  UserRound,
} from "lucide-react";
import { useAuthStore, type AuthUser, type UserRole } from "@/lib/auth-store";
import Logo from "@/components/Logo";

function RegisterForm() {
  const searchParams = useSearchParams();
  const initialRole =
    searchParams.get("role") === "recruiter" ? "recruiter" : "candidate";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>(initialRole);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const payload = { name: name.trim(), email: email.trim(), password, role };

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    setLoading(false);

    if (res.ok && data.user) {
      if (data.user.role === "recruiter") {
        setMessage(
          data.message ||
            "Your recruiter account is awaiting admin approval. You can sign in once approved."
        );
        return;
      }
      login(data.user as AuthUser);
      router.push(
        data.user.role === "recruiter"
          ? "/dashboard/recruiter"
          : "/dashboard/candidate",
      );
      return;
    }

    setMessage(data.message || "Account creation failed. Please try again.");
  }

  const roles = [
    {
      value: "candidate" as const,
      title: "Job Candidate",
      text: "Explore roles & apply",
      icon: UserRound,
    },
    {
      value: "recruiter" as const,
      title: "Employer / Recruiter",
      text: "Post jobs & hire talent",
      icon: Building2,
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 dark:bg-[#070b14] flex items-center justify-center p-4">
      <div className="hero-grid absolute inset-0 pointer-events-none" />
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-purple-600/20 blur-[130px] animate-pulse-glow [animation-delay:2s]" />

      <div className="relative w-full max-w-md my-8">
        <div className="glass-card animate-fade-in-up rounded-3xl p-8 sm:p-10 border border-slate-200/80 dark:border-white/10 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <Logo size="md" href="/" />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-white transition"
            >
              <ArrowLeft size={14} /> Back
            </Link>
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Create your account
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Join thousands of professionals on SmartJobs.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                I want to join as:
              </label>
              <div className="grid grid-cols-2 gap-3">
                {roles.map((r) => {
                  const Icon = r.icon;
                  const selected = role === r.value;
                  return (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setRole(r.value)}
                      className={`flex flex-col items-start gap-1 rounded-2xl border p-3 text-left transition-all duration-200 ${
                        selected
                          ? "border-blue-600 bg-blue-50/80 dark:border-blue-500 dark:bg-blue-500/10 shadow-sm"
                          : "border-slate-200 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/20"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <Icon
                          size={18}
                          className={
                            selected
                              ? "text-blue-600 dark:text-blue-400"
                              : "text-slate-400"
                          }
                        />
                        {selected && (
                          <div className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white">
                            <Check size={10} />
                          </div>
                        )}
                      </div>
                      <span className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                        {r.title}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        {r.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Full Name
              </label>
              <div className="relative">
                <UserRound
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                  placeholder="Jane Doe"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-10 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                  placeholder="Min 6 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 py-3.5 font-bold text-white shadow-xl shadow-blue-500/25 transition hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Complete Registration"}
            </button>
          </form>

          {message && (
            <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400">
              {message}
            </p>
          )}

          <p className="mt-6 text-center text-xs font-medium text-slate-600 dark:text-slate-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-blue-600 hover:underline dark:text-blue-400"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  );
}

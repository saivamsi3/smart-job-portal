"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowLeft, Eye, EyeOff, Lock, Mail, Sparkles } from "lucide-react";
import { useAuthStore, type AuthUser } from "@/lib/auth-store";
import Logo from "@/components/Logo";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const router = useRouter();
  const searchParams = useSearchParams();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const payload = { email: email.trim(), password };

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    setLoading(false);

    if (res.ok && data.user) {
      const user = data.user as AuthUser;
      login(user);
      const next = searchParams.get("next");
      if (next?.startsWith("/")) {
        router.push(next);
      } else {
        router.push(
          user.role === "admin"
            ? "/admin/dashboard"
            : user.role === "recruiter"
              ? "/dashboard/recruiter"
              : "/dashboard/candidate"
        );
      }
      return;
    }

    setMessage(data.message || "Login failed. Please check your email and password.");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 dark:bg-[#070b14] flex items-center justify-center p-4">
      <div className="hero-grid absolute inset-0 pointer-events-none" />
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-[130px] animate-pulse-glow [animation-delay:2s]" />

      <div className="relative w-full max-w-md my-8">
        <div className="glass-card animate-fade-in-up rounded-3xl p-8 sm:p-10 border border-slate-200/80 dark:border-white/10 shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <Logo size="md" href="/" />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-white transition"
            >
              <ArrowLeft size={14} /> Back
            </Link>
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Welcome back
          </h1>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Enter your credentials to access your SmartJobs account.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Email Address
              </label>
              <div className="relative">
                <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-10 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                  placeholder="••••••••"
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
              {loading ? "Authenticating..." : "Sign In to Portal"}
            </button>
          </form>

          {message && (
            <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400">
              {message}
            </p>
          )}

          <p className="mt-6 text-center text-xs font-medium text-slate-600 dark:text-slate-400">
            Don&apos;t have an account yet?{" "}
            <Link href="/register" className="font-bold text-blue-600 hover:underline dark:text-blue-400">
              Create account free
            </Link>
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-xs dark:border-white/10 dark:bg-slate-800/40">
            <div className="flex items-center justify-between mb-2">
              <p className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Demo Accounts
              </p>
              <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                Click to auto-fill
              </span>
            </div>
            <div className="space-y-2">
              {[
                { label: "Admin", email: "admin@smartjobs.dev", password: "admin123", badge: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" },
                { label: "Recruiter", email: "recruiter@smartjobs.dev", password: "recruiter123", badge: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" },
                { label: "Candidate", email: "candidate@smartjobs.dev", password: "candidate123", badge: "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400" },
              ].map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => {
                    setEmail(account.email);
                    setPassword(account.password);
                  }}
                  className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-left transition hover:border-blue-500 hover:bg-blue-50/50 dark:border-white/10 dark:bg-slate-800 dark:hover:border-blue-400 dark:hover:bg-slate-700/50 group cursor-pointer"
                >
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">{account.label}:</span>{" "}
                    <span className="font-mono text-slate-600 dark:text-slate-300">{account.email}</span>
                    <span className="mx-1 text-slate-400">/</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">{account.password}</span>
                  </div>
                  <span className={`rounded-lg px-2 py-1 text-[10px] font-bold group-hover:bg-blue-600 group-hover:text-white transition ${account.badge}`}>
                    Auto-fill
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

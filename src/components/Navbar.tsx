"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, Moon, Sun, X, LogOut, LayoutDashboard, ChevronRight } from "lucide-react";
import { useAuthStore, useThemeStore } from "@/lib/auth-store";
import Logo from "./Logo";

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { isLoggedIn, userName, userRole, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();

  const dashboardHref =
    userRole === "admin"
      ? "/admin/dashboard"
      : userRole === "recruiter"
        ? "/dashboard/recruiter"
        : "/dashboard/candidate";

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    logout();
    router.push("/");
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/60 dark:border-white/10 transition-all duration-300">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand Logo */}
        <Logo size="md" href="/" />

        {/* Actions & Controls */}
        <div className="flex items-center gap-3">
          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 transition-all duration-300 hover:border-blue-500 hover:text-blue-600 hover:shadow-md dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:text-white"
          >
            {theme === "dark" ? (
              <Sun size={18} className="text-amber-400" />
            ) : (
              <Moon size={18} className="text-indigo-600" />
            )}
          </button>

          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link
                href={dashboardHref}
                className="group inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-slate-800 dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-[11px] font-bold text-white">
                  {userName ? userName.charAt(0).toUpperCase() : "U"}
                </span>
                <span className="hidden sm:inline">Dashboard</span>
                <ChevronRight size={14} className="opacity-70 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <button
                onClick={handleLogout}
                title="Logout"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-rose-500/30 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <Link
                href="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-white"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="relative inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-blue-500/40 hover:scale-[1.02]"
              >
                <span>Get Started</span>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

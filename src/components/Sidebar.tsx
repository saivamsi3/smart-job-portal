"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Briefcase,
  Building2,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Upload,
  UserRound,
  Users,
  ClipboardList,
  Sparkles,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import type { UserRole } from "@/lib/auth-store";

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
}

const candidateNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard/candidate", icon: LayoutDashboard },
  { label: "My Profile", href: "/dashboard/candidate/profile", icon: UserRound },
  { label: "Resume Upload", href: "/dashboard/candidate/resume", icon: Upload },
  { label: "My Applications", href: "/dashboard/candidate/applications", icon: ClipboardList },
  { label: "Browse Jobs", href: "/jobs", icon: Briefcase },
];

const recruiterNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard/recruiter", icon: LayoutDashboard },
  { label: "Company Profile", href: "/dashboard/recruiter/company", icon: Building2 },
  { label: "Post New Job", href: "/dashboard/recruiter/post-job", icon: FileText },
  { label: "Manage Jobs", href: "/dashboard/recruiter/jobs", icon: FolderKanban },
  { label: "Review Applicants", href: "/dashboard/recruiter/applicants", icon: Users },
];

const adminNav: NavItem[] = [
  { label: "Dashboard Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Manage Users", href: "/admin/users", icon: Users },
  { label: "All Job Posts", href: "/admin/jobs", icon: Briefcase },
  { label: "All Applications", href: "/admin/applications", icon: ClipboardList },
];

const navByRole: Record<UserRole, NavItem[]> = {
  candidate: candidateNav,
  recruiter: recruiterNav,
  admin: adminNav,
};

export default function Sidebar() {
  const pathname = usePathname();
  const { userRole, userName } = useAuthStore();
  const items = navByRole[userRole] ?? candidateNav;

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white/50 p-5 lg:flex dark:border-white/10 dark:bg-slate-900/40 backdrop-blur-xl">
      {/* User Info Badge */}
      <div className="mb-6 flex items-center gap-3 rounded-2xl glass-card p-3 border border-slate-200/80 dark:border-white/10 shadow-sm">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-sm font-bold text-white shadow-md shadow-blue-500/20">
          {userName ? userName.charAt(0).toUpperCase() : "U"}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
            {userName || "User"}
          </p>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 capitalize">
            <Sparkles size={10} /> {userRole} account
          </span>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-1.5">
        {items.map((item) => {
          const active = pathname === item.href || (item.href !== "/jobs" && pathname.startsWith(`${item.href}/`));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold transition-all duration-300 ${
                active
                  ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-blue-500/25"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Nav */}
      <div className="mt-auto space-y-1.5 border-t border-slate-200/80 pt-4 dark:border-white/10">
        <Link
          href="/jobs"
          className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white transition"
        >
          <BarChart3 size={16} />
          <span>Browse All Jobs</span>
        </Link>
        <Link
          href="/about"
          className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white transition"
        >
          <Settings size={16} />
          <span>Platform Overview</span>
        </Link>
      </div>
    </aside>
  );
}

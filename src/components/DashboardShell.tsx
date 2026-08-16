"use client";

import Sidebar from "@/components/Sidebar";
import MobileDashboardNav from "@/components/MobileDashboardNav";
import {
  LayoutDashboard,
  UserRound,
  Upload,
  ClipboardList,
  Briefcase,
  Building2,
  FileText,
  FolderKanban,
  Users,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import type { UserRole } from "@/lib/auth-store";

const navByRole: Record<UserRole, MobileNavItem[]> = {
  candidate: [
    { label: "Dashboard", href: "/dashboard/candidate", icon: LayoutDashboard },
    { label: "Profile", href: "/dashboard/candidate/profile", icon: UserRound },
    { label: "Resume", href: "/dashboard/candidate/resume", icon: Upload },
    { label: "Applications", href: "/dashboard/candidate/applications", icon: ClipboardList },
    { label: "Jobs", href: "/jobs", icon: Briefcase },
  ],
  recruiter: [
    { label: "Dashboard", href: "/dashboard/recruiter", icon: LayoutDashboard },
    { label: "Company", href: "/dashboard/recruiter/company", icon: Building2 },
    { label: "Post Job", href: "/dashboard/recruiter/post-job", icon: FileText },
    { label: "Jobs", href: "/dashboard/recruiter/jobs", icon: FolderKanban },
    { label: "Applicants", href: "/dashboard/recruiter/applicants", icon: Users },
  ],
  admin: [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Jobs", href: "/admin/jobs", icon: Briefcase },
    { label: "Applications", href: "/admin/applications", icon: ClipboardList },
  ],
};

interface MobileNavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
}

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const { userRole } = useAuthStore();
  const items = navByRole[userRole] ?? navByRole.candidate;

  return (
    <div className="mx-auto flex max-w-7xl gap-6 px-4 py-8 sm:px-6">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <MobileDashboardNav items={items} />
        {children}
      </main>
    </div>
  );
}

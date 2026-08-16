"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Clock,
  Mail,
  Search,
  ShieldCheck,
  ShieldOff,
  UserRound,
  Users,
  X,
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  created_at?: string;
};

const roleStyles: Record<string, string> = {
  candidate: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/30",
  recruiter: "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-500/10 dark:text-violet-400 dark:ring-violet-500/30",
  admin: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:ring-rose-500/30",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users");
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      setUsers(data.users ?? []);
    } catch {
      setMessage("Failed to load users. Is the database reachable?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchesQuery =
        !query ||
        u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.email.toLowerCase().includes(query.toLowerCase());
      const matchesRole = roleFilter === "all" || u.role === roleFilter;
      return matchesQuery && matchesRole;
    });
  }, [users, query, roleFilter]);

  async function setStatus(id: number, status: string) {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)));
      setMessage("");
    } else {
      const data = await res.json().catch(() => ({}));
      setMessage(data.message || "Failed to update user status.");
    }
  }

  function renderActions(user: User) {
    if (user.role === "admin") return null;

    const buttons: { label: string; to: string; className: string; icon: typeof Check; title: string }[] = [];

    if (user.role === "recruiter" && (user.status === "pending" || user.status === "rejected")) {
      buttons.push({
        label: "Approve",
        to: "active",
        icon: Check,
        title: "Approve recruiter",
        className: "border-emerald-500 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-400 dark:text-emerald-400 dark:hover:bg-emerald-500/10",
      });
    }
    if (user.role === "recruiter" && user.status === "pending") {
      buttons.push({
        label: "Reject",
        to: "rejected",
        icon: X,
        title: "Reject recruiter",
        className: "border-rose-500 text-rose-600 hover:bg-rose-50 dark:border-rose-400 dark:text-rose-400 dark:hover:bg-rose-500/10",
      });
    }
    if (user.status === "active") {
      buttons.push({
        label: "Suspend",
        to: "suspended",
        icon: ShieldOff,
        title: "Suspend user",
        className: "border-slate-300 text-slate-600 hover:border-rose-500 hover:text-rose-600 dark:border-slate-600 dark:text-slate-300",
      });
    } else if (user.status === "suspended") {
      buttons.push({
        label: "Activate",
        to: "active",
        icon: ShieldCheck,
        title: "Activate user",
        className: "border-emerald-500 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-400 dark:text-emerald-400 dark:hover:bg-emerald-500/10",
      });
    }

    return (
      <div className="flex justify-end gap-2">
        {buttons.map((btn) => {
          const Icon = btn.icon;
          return (
            <button
              key={btn.label}
              onClick={() => setStatus(user.id, btn.to)}
              title={btn.title}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${btn.className}`}
            >
              <Icon size={14} /> {btn.label}
            </button>
          );
        })}
      </div>
    );
  }

  const pendingRecruiters = users.filter(
    (u) => u.role === "recruiter" && u.status === "pending"
  ).length;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
          Users Management
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
          Manage users
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Approve or reject recruiter accounts, suspend offenders, and manage all registered users.
        </p>
      </div>

      {message && (
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400">
          {message}
        </p>
      )}

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Total Users", value: users.length, icon: Users },
          { label: "Candidates", value: users.filter((u) => u.role === "candidate").length, icon: UserRound },
          { label: "Recruiters", value: users.filter((u) => u.role === "recruiter").length, icon: ShieldCheck },
          { label: "Pending Approval", value: pendingRecruiters, icon: Clock },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-2xl p-5">
            <stat.icon size={18} className="text-blue-600 dark:text-blue-400" />
            <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="glass flex flex-1 items-center gap-2 rounded-xl px-4">
          <Search size={16} className="text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
            placeholder="Search by name or email..."
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <option value="all">All Roles</option>
          <option value="candidate">Candidate</option>
          <option value="recruiter">Recruiter</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass relative h-20 overflow-hidden rounded-2xl">
              <div className="shimmer absolute inset-0" />
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5 font-semibold">User</th>
                <th className="px-5 py-3.5 font-semibold">Role</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Joined</th>
                <th className="px-5 py-3.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900/40">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                    No users found.
                  </td>
                </tr>
              ) : (
                filtered.map((user) => (
                  <tr key={user.id} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full gradient-bg text-xs font-bold text-white">
                          {user.name.charAt(0)}
                        </span>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{user.name}</p>
                          <p className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                            <Mail size={11} /> {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${
                          roleStyles[user.role] ?? "bg-slate-50 text-slate-600 ring-slate-200 dark:bg-slate-500/10 dark:text-slate-300 dark:ring-slate-500/30"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge
                        status={
                          user.status === "active"
                            ? "Active"
                            : user.status === "suspended"
                              ? "Suspended"
                              : user.status === "pending"
                                ? "Pending"
                                : "Rejected"
                        }
                      />
                    </td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400">
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="px-5 py-4">{renderActions(user)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

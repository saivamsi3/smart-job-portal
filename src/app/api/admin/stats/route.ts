import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const session = getSession(request);
    if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (session.role !== "admin") {
      return NextResponse.json({ message: "Admin only" }, { status: 403 });
    }

    const [users, candidates, recruiters, jobs, applications, statuses] = await Promise.all([
      query("SELECT COUNT(*)::int AS count FROM users"),
      query("SELECT COUNT(*)::int AS count FROM users WHERE role = 'candidate'"),
      query("SELECT COUNT(*)::int AS count FROM users WHERE role = 'recruiter'"),
      query("SELECT COUNT(*)::int AS count FROM jobs"),
      query("SELECT COUNT(*)::int AS count FROM applications"),
      query(
        `SELECT status, COUNT(*)::int AS count FROM applications GROUP BY status`
      ),
    ]);

    const statusMap: Record<string, number> = {};
    for (const row of statuses.rows) {
      statusMap[row.status] = row.count;
    }

    return NextResponse.json({
      stats: {
        totalUsers: users.rows[0].count,
        candidates: candidates.rows[0].count,
        recruiters: recruiters.rows[0].count,
        totalJobs: jobs.rows[0].count,
        totalApplications: applications.rows[0].count,
        statuses: statusMap,
      },
    });
  } catch (error) {
    console.error("Failed to load admin stats", error);
    return NextResponse.json({ message: "Failed to load admin stats" }, { status: 500 });
  }
}

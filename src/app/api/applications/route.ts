import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const session = getSession(request);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    let rows;
    if (session.role === "admin") {
      const result = await query(
        `SELECT a.id, a.job_id, a.candidate_name, a.resume, a.title, a.status, a.created_at
         FROM applications a ORDER BY a.id DESC`
      );
      rows = result.rows;
    } else if (session.role === "recruiter") {
      const result = await query(
        `SELECT a.id, a.job_id, a.candidate_name, a.resume, a.title, a.status, a.created_at
         FROM applications a
         JOIN jobs j ON j.id = a.job_id
         WHERE j.recruiter_id = $1
         ORDER BY a.id DESC`,
        [session.userId]
      );
      rows = result.rows;
    } else {
      const result = await query(
        `SELECT a.id, a.job_id, a.candidate_name, a.resume, a.title, a.status, a.created_at
         FROM applications a
         WHERE a.user_id = $1
         ORDER BY a.id DESC`,
        [session.userId]
      );
      rows = result.rows;
    }

    return NextResponse.json(rows);
  } catch (error) {
    console.error("Failed to load applications", error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const session = getSession(request);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    if (session.role === "recruiter") {
      return NextResponse.json(
        { message: "Recruiters cannot apply for jobs" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { jobId, resume, title } = body ?? {};

    if (!jobId || !title) {
      return NextResponse.json(
        { message: "Job ID and title are required" },
        { status: 400 }
      );
    }

    const existing = await query(
      "SELECT id FROM applications WHERE job_id = $1 AND user_id = $2",
      [jobId, session.userId]
    );
    if (existing.rows.length > 0) {
      return NextResponse.json(
        { message: "You have already applied for this job" },
        { status: 409 }
      );
    }

    const { rows } = await query(
      `INSERT INTO applications (job_id, user_id, candidate_name, resume, title, status)
       VALUES ($1, $2, $3, $4, $5, 'Applied')
       RETURNING id, job_id, user_id, candidate_name, resume, title, status, created_at`,
      [jobId, session.userId, session.name, resume ?? null, title]
    );

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error("Failed to create application", error);
    return NextResponse.json({ message: "Failed to create application" }, { status: 500 });
  }
}

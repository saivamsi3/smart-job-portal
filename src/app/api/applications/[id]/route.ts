import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSession } from "@/lib/auth";

const VALID_STATUSES = ["Applied", "Pending", "Shortlisted", "Selected", "Hired", "Rejected"];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = getSession(request);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { status } = body ?? {};

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }

    const appResult = await query(
      `SELECT a.job_id, j.recruiter_id FROM applications a
       LEFT JOIN jobs j ON j.id = a.job_id
       WHERE a.id = $1`,
      [id]
    );
    if (appResult.rows.length === 0) {
      return NextResponse.json({ message: "Application not found" }, { status: 404 });
    }
    const { recruiter_id } = appResult.rows[0];
    if (session.role !== "admin" && recruiter_id !== session.userId) {
      return NextResponse.json(
        { message: "You can only update applications for your own jobs" },
        { status: 403 }
      );
    }

    const { rows } = await query(
      `UPDATE applications SET status = $1 WHERE id = $2
       RETURNING id, job_id, candidate_name, resume, title, status, created_at`,
      [status, id]
    );

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Failed to update application", error);
    return NextResponse.json({ message: "Failed to update application" }, { status: 500 });
  }
}

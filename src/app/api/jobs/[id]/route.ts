import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { rows } = await query(
      "SELECT id, title, company, location, salary, description, recruiter_id, created_at FROM jobs WHERE id = $1",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "Job not found" }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to load job" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = getSession(request);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const jobResult = await query("SELECT recruiter_id FROM jobs WHERE id = $1", [id]);
    if (jobResult.rows.length === 0) {
      return NextResponse.json({ message: "Job not found" }, { status: 404 });
    }
    const owner = jobResult.rows[0].recruiter_id;
    if (session.role !== "admin" && owner !== session.userId) {
      return NextResponse.json(
        { message: "You can only edit your own jobs" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { title, location, salary, description } = body ?? {};
    if (!title) {
      return NextResponse.json({ message: "Title is required" }, { status: 400 });
    }

    const { rows } = await query(
      `UPDATE jobs
       SET title = $1, location = $2, salary = $3, description = $4
       WHERE id = $5
       RETURNING id, title, company, location, salary, description, recruiter_id`,
      [title, location ?? null, salary ?? null, description ?? null, id]
    );

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to update job" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = getSession(request);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const jobResult = await query("SELECT recruiter_id FROM jobs WHERE id = $1", [id]);
    if (jobResult.rows.length === 0) {
      return NextResponse.json({ message: "Job not found" }, { status: 404 });
    }
    const owner = jobResult.rows[0].recruiter_id;
    if (session.role !== "admin" && owner !== session.userId) {
      return NextResponse.json(
        { message: "You can only delete your own jobs" },
        { status: 403 }
      );
    }

    await query("DELETE FROM jobs WHERE id = $1", [id]);
    return NextResponse.json({ message: "Job deleted", id });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to delete job" }, { status: 500 });
  }
}

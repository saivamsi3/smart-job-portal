import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim() ?? "";
    const location = searchParams.get("location")?.trim() ?? "";
    const minSalary = Number(searchParams.get("minSalary") ?? 0);
    const maxSalary = Number(searchParams.get("maxSalary") ?? Infinity);
    const page = Math.max(1, Number(searchParams.get("page") ?? 1));
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") ?? 20)));

    const conditions: string[] = [];
    const params: unknown[] = [];

    if (q) {
      params.push(`%${q}%`);
      conditions.push(
        `(title ILIKE $${params.length} OR company ILIKE $${params.length} OR description ILIKE $${params.length})`
      );
    }
    if (location) {
      params.push(`%${location}%`);
      conditions.push(`location ILIKE $${params.length}`);
    }
    if (Number.isFinite(minSalary) && minSalary > 0) {
      params.push(minSalary);
      conditions.push(`salary >= $${params.length}`);
    }
    if (Number.isFinite(maxSalary)) {
      params.push(maxSalary);
      conditions.push(`salary <= $${params.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const countResult = await query(
      `SELECT COUNT(*)::int AS total FROM jobs ${where}`,
      params
    );

    const offset = (page - 1) * limit;
    const { rows } = await query(
      `SELECT id, title, company, location, salary, description, recruiter_id, created_at
       FROM jobs
       ${where}
       ORDER BY id DESC
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limit, offset]
    );

    return NextResponse.json({ jobs: rows, total: countResult.rows[0].total });
  } catch (error) {
    console.error("Failed to load jobs", error);
    return NextResponse.json({ jobs: [], total: 0 }, { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const session = getSession(request);
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "recruiter" && session.role !== "admin") {
      return NextResponse.json(
        { message: "Only recruiters can post jobs" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { title, company, location, salary, description } = body ?? {};

    if (!title || !company) {
      return NextResponse.json(
        { message: "Title and company are required" },
        { status: 400 }
      );
    }

    const { rows } = await query(
      `INSERT INTO jobs (title, company, location, salary, description, recruiter_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, title, company, location, salary, description, recruiter_id`,
      [
        title,
        company,
        location ?? null,
        salary ?? null,
        description ?? null,
        session.userId,
      ]
    );

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error("Failed to create job", error);
    return NextResponse.json({ message: "Failed to create job" }, { status: 500 });
  }
}

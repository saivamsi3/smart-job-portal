import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET() {
  try {
    const { rows } = await query(
      "SELECT id, title, company, location, salary, description FROM jobs ORDER BY id DESC"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Failed to load jobs", error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, company, location, salary, description, recruiter_id } = body;

    if (!title || !company) {
      return NextResponse.json(
        { message: "Title and company are required" },
        { status: 400 }
      );
    }

    const { rows } = await query(
      "INSERT INTO jobs (title, company, location, salary, description, recruiter_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, title, company, location, salary, description",
      [title, company, location ?? null, salary ?? null, description ?? null, recruiter_id ?? null]
    );

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error("Failed to create job", error);
    return NextResponse.json(
      { message: "Failed to create job", error: String(error) },
      { status: 500 }
    );
  }
}

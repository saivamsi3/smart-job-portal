import { NextResponse } from "next/server";
import { query } from "@/lib/db";

async function ensureApplicationsSchema() {
  await query(`
    CREATE TABLE IF NOT EXISTS applications (
      id SERIAL PRIMARY KEY,
      job_id INTEGER NOT NULL,
      candidate_name VARCHAR(255) NOT NULL,
      resume TEXT,
      title VARCHAR(255) NOT NULL,
      status VARCHAR(50) DEFAULT 'Applied',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await query(`
    ALTER TABLE applications
      ADD COLUMN IF NOT EXISTS candidate_name VARCHAR(255) NOT NULL DEFAULT 'Unknown',
      ADD COLUMN IF NOT EXISTS resume TEXT,
      ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'Applied'
  `);
}

export async function GET() {
  try {
    await ensureApplicationsSchema();

    const { rows } = await query(
      "SELECT id, job_id, candidate_name, resume, title, status, created_at FROM applications ORDER BY id DESC"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Failed to load applications", error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureApplicationsSchema();

    const body = await request.json();
    const { jobId, candidateName, resume, title, status = "Applied" } = body ?? {};

    const { rows } = await query(
      "INSERT INTO applications (job_id, candidate_name, resume, title, status) VALUES ($1, $2, $3, $4, $5) RETURNING id, job_id, candidate_name, resume, title, status",
      [jobId ?? 0, candidateName ?? "Unknown", resume ?? null, title ?? "Untitled Application", status]
    );

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error("Failed to create application", error);
    return NextResponse.json({ message: "Failed to create application" }, { status: 500 });
  }
}

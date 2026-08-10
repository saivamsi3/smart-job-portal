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

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body ?? {};

    await ensureApplicationsSchema();

    const { rows } = await query(
      "UPDATE applications SET status = $1 WHERE id = $2 RETURNING id, job_id, candidate_name, resume, title, status",
      [status, id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "Application not found" }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Failed to update application", error);
    return NextResponse.json({ message: "Failed to update application" }, { status: 500 });
  }
}

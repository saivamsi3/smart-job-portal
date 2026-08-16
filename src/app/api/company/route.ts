import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const session = getSession(request);
    if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (session.role !== "recruiter") {
      return NextResponse.json({ message: "Only recruiters have company profiles" }, { status: 403 });
    }

    const result = await query(
      `SELECT id, recruiter_id, name, industry, website, description, location, created_at
       FROM companies WHERE recruiter_id = $1`,
      [session.userId]
    );

    return NextResponse.json({ company: result.rows[0] ?? null });
  } catch (error) {
    console.error("Failed to load company", error);
    return NextResponse.json({ message: "Failed to load company" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = getSession(request);
    if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (session.role !== "recruiter") {
      return NextResponse.json({ message: "Only recruiters have company profiles" }, { status: 403 });
    }

    const body = await request.json();
    const { name, industry, website, description, location } = body ?? {};

    if (!name) {
      return NextResponse.json({ message: "Company name is required" }, { status: 400 });
    }

    await query(
      `INSERT INTO companies (recruiter_id, name, industry, website, description, location)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (recruiter_id) DO UPDATE SET
         name = EXCLUDED.name,
         industry = EXCLUDED.industry,
         website = EXCLUDED.website,
         description = EXCLUDED.description,
         location = EXCLUDED.location`,
      [
        session.userId,
        name,
        industry ?? null,
        website ?? null,
        description ?? null,
        location ?? null,
      ]
    );

    const result = await query(
      `SELECT id, recruiter_id, name, industry, website, description, location, created_at
       FROM companies WHERE recruiter_id = $1`,
      [session.userId]
    );

    return NextResponse.json({ company: result.rows[0] });
  } catch (error) {
    console.error("Failed to save company", error);
    return NextResponse.json({ message: "Failed to save company" }, { status: 500 });
  }
}

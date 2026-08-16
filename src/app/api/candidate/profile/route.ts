import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSession } from "@/lib/auth";

function parseSkills(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map((s) => String(s)).filter(Boolean);
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export async function GET(request: Request) {
  try {
    const session = getSession(request);
    if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (session.role !== "candidate") {
      return NextResponse.json({ message: "Only candidates have profiles" }, { status: 403 });
    }

    const result = await query(
      `SELECT id, user_id, phone, location, education, experience, skills, resume_url, updated_at
       FROM candidate_profiles WHERE user_id = $1`,
      [session.userId]
    );

    const profile = result.rows[0] ?? null;
    return NextResponse.json({ profile });
  } catch (error) {
    console.error("Failed to load profile", error);
    return NextResponse.json({ message: "Failed to load profile" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = getSession(request);
    if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (session.role !== "candidate") {
      return NextResponse.json({ message: "Only candidates have profiles" }, { status: 403 });
    }

    const body = await request.json();
    const { phone, location, education, experience, skills, resume_url } = body ?? {};

    await query(
      `INSERT INTO candidate_profiles (user_id, phone, location, education, experience, skills, resume_url, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, CURRENT_TIMESTAMP)
       ON CONFLICT (user_id) DO UPDATE SET
         phone = EXCLUDED.phone,
         location = EXCLUDED.location,
         education = EXCLUDED.education,
         experience = EXCLUDED.experience,
         skills = EXCLUDED.skills,
         resume_url = EXCLUDED.resume_url,
         updated_at = CURRENT_TIMESTAMP`,
      [
        session.userId,
        phone ?? null,
        location ?? null,
        education ?? null,
        experience ?? null,
        parseSkills(skills),
        resume_url ?? null,
      ]
    );

    const result = await query(
      `SELECT id, user_id, phone, location, education, experience, skills, resume_url, updated_at
       FROM candidate_profiles WHERE user_id = $1`,
      [session.userId]
    );

    return NextResponse.json({ profile: result.rows[0] });
  } catch (error) {
    console.error("Failed to save profile", error);
    return NextResponse.json({ message: "Failed to save profile" }, { status: 500 });
  }
}

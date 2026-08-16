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

    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim() ?? "";

    let rows;
    if (q) {
      const result = await query(
        `SELECT id, name, email, role, status, created_at FROM users
         WHERE name ILIKE $1 OR email ILIKE $1
         ORDER BY id DESC`,
        [`%${q}%`]
      );
      rows = result.rows;
    } else {
      const result = await query(
        "SELECT id, name, email, role, status, created_at FROM users ORDER BY id DESC"
      );
      rows = result.rows;
    }

    return NextResponse.json({ users: rows });
  } catch (error) {
    console.error("Failed to load users", error);
    return NextResponse.json({ message: "Failed to load users" }, { status: 500 });
  }
}

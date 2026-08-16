import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSession } from "@/lib/auth";

const VALID_STATUSES = ["active", "pending", "suspended", "rejected"];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = getSession(request);
    if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (session.role !== "admin") {
      return NextResponse.json({ message: "Admin only" }, { status: 403 });
    }

    const { id } = await params;
    const userId = Number(id);
    if (!Number.isInteger(userId)) {
      return NextResponse.json({ message: "Invalid user id" }, { status: 400 });
    }

    const body = await request.json();
    const { status } = body ?? {};
    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }

    const existing = await query("SELECT id, role FROM users WHERE id = $1", [userId]);
    if (existing.rows.length === 0) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    if (existing.rows[0].role === "admin") {
      return NextResponse.json(
        { message: "Cannot change the status of an admin account" },
        { status: 400 }
      );
    }

    const { rows } = await query(
      "UPDATE users SET status = $1 WHERE id = $2 RETURNING id, name, email, role, status",
      [status, userId]
    );

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Failed to update user", error);
    return NextResponse.json({ message: "Failed to update user" }, { status: 500 });
  }
}

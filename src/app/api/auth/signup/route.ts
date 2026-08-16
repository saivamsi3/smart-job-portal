import { NextResponse } from "next/server";
import { ensureSchema, query } from "@/lib/db";
import { createPasswordHash, signToken, TOKEN_COOKIE, type UserRole } from "@/lib/auth";

const VALID_ROLES: UserRole[] = ["candidate", "recruiter", "admin"];

export async function POST(request: Request) {
  try {
    await ensureSchema();

    const body = await request.json();
    const { name, email, password, role } = body ?? {};

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Name, email, and password are required" },
        { status: 400 }
      );
    }
    if (!VALID_ROLES.includes(role)) {
      return NextResponse.json(
        { message: "Role must be candidate, recruiter, or admin" },
        { status: 400 }
      );
    }
    if (typeof password !== "string" || password.length < 6) {
      return NextResponse.json(
        { message: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const existing = await query("SELECT id FROM users WHERE email = $1", [email]);
    if (existing.rows.length > 0) {
      return NextResponse.json({ message: "User already exists" }, { status: 409 });
    }

    const passwordHash = createPasswordHash(password);
    const status = role === "recruiter" ? "pending" : "active";
    const result = await query(
      "INSERT INTO users (name, email, password_hash, role, status) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, role, status",
      [name, email, passwordHash, role, status]
    );
    const user = result.rows[0];

    if (role === "candidate") {
      await query("INSERT INTO candidate_profiles (user_id) VALUES ($1)", [user.id]);
    }

    if (role === "recruiter") {
      return NextResponse.json(
        {
          user: { id: user.id, name: user.name, email: user.email, role: user.role, status: user.status },
          message: "Your recruiter account is awaiting admin approval. You can sign in once approved.",
        },
        { status: 201 }
      );
    }

    const token = signToken({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.json(
      { user: { id: user.id, name: user.name, email: user.email, role: user.role, status: user.status }, token },
      { status: 201 }
    );
    response.cookies.set(TOKEN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    console.error("Signup error", error);
    return NextResponse.json({ message: "Signup failed" }, { status: 500 });
  }
}

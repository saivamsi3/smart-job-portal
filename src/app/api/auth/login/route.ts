import { NextResponse } from "next/server";
import { ensureSchema, query } from "@/lib/db";
import { signToken, TOKEN_COOKIE, verifyPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    await ensureSchema();

    const body = await request.json();
    const { email, password } = body ?? {};

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    const result = await query(
      "SELECT id, name, email, password_hash, role, status FROM users WHERE email = $1",
      [email]
    );
    if (result.rows.length === 0) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    const user = result.rows[0];
    const valid = verifyPassword(password, user.password_hash);
    if (!valid) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    if (user.status === "pending") {
      return NextResponse.json(
        { message: "Your recruiter account is awaiting admin approval. Please check back later." },
        { status: 403 }
      );
    }
    if (user.status === "suspended") {
      return NextResponse.json(
        { message: "Your account has been suspended. Contact support for assistance." },
        { status: 403 }
      );
    }
    if (user.status === "rejected") {
      return NextResponse.json(
        { message: "Your recruiter account was not approved." },
        { status: 403 }
      );
    }

    const token = signToken({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role, status: user.status },
      token,
    });
    response.cookies.set(TOKEN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    console.error("Login error", error);
    return NextResponse.json({ message: "Login failed" }, { status: 500 });
  }
}

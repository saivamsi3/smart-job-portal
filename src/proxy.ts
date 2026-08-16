import { NextRequest, NextResponse } from "next/server";
import { TOKEN_COOKIE, verifyToken, type UserRole } from "@/lib/auth";

function roleFor(pathname: string): UserRole | null {
  if (pathname.startsWith("/admin")) return "admin";
  if (pathname.startsWith("/dashboard/recruiter")) return "recruiter";
  if (pathname.startsWith("/dashboard/candidate")) return "candidate";
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  const session = token ? verifyToken(token) : null;
  const requiredRole = roleFor(pathname);

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/login";
  loginUrl.searchParams.set("next", pathname);

  if (!requiredRole) {
    // Any authenticated user may access the generic dashboard shell.
    if (!session && pathname.startsWith("/dashboard")) {
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (!session) {
    return NextResponse.redirect(loginUrl);
  }

  if (session.role !== requiredRole) {
    const homeUrl = request.nextUrl.clone();
    homeUrl.pathname =
      session.role === "admin"
        ? "/admin/dashboard"
        : session.role === "recruiter"
          ? "/dashboard/recruiter"
          : "/dashboard/candidate";
    homeUrl.search = "";
    return NextResponse.redirect(homeUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};

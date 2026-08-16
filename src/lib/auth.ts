import crypto from "node:crypto";

export type UserRole = "candidate" | "recruiter" | "admin";

export const TOKEN_COOKIE = "sjp_token";
const JWT_SECRET = process.env.JWT_SECRET || "smart-job-portal-dev-secret";
const JWT_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export function createPasswordHash(password: string) {
  return crypto
    .pbkdf2Sync(password, "smart-job-portal", 100000, 64, "sha512")
    .toString("hex");
}

export function verifyPassword(password: string, storedHash: string) {
  const hash = createPasswordHash(password);
  return hash === storedHash;
}

function base64UrlEncode(input: string | Buffer) {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecode(input: string) {
  return Buffer.from(input, "base64url").toString("utf8");
}

export interface SessionPayload {
  userId: number;
  name: string;
  email: string;
  role: UserRole;
  exp: number;
}

export function signToken(payload: Omit<SessionPayload, "exp">) {
  const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = base64UrlEncode(
    JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + JWT_TTL_SECONDS })
  );
  const signature = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${header}.${body}`)
    .digest("base64url");
  return `${header}.${body}.${signature}`;
}

export function verifyToken(token: string): Omit<SessionPayload, "exp"> | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [header, body, signature] = parts;

  const expected = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${header}.${body}`)
    .digest("base64url");
  if (signature !== expected) return null;

  try {
    const payload = JSON.parse(base64UrlDecode(body)) as SessionPayload;
    if (typeof payload.exp !== "number" || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      userId: payload.userId,
      name: payload.name,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return null;
  }
}

export function getToken(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${TOKEN_COOKIE}=([^;]*)`));
  return match?.[1] || null;
}

export function getSession(request: Request) {
  const token = getToken(request);
  if (!token) return null;
  return verifyToken(token);
}

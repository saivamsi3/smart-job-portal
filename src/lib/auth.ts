import crypto from "node:crypto";

const saltRounds = 10;

export function createPasswordHash(password: string) {
  return crypto.pbkdf2Sync(password, "smart-job-portal", 100000, 64, "sha512").toString("hex");
}

export function verifyPassword(password: string, storedHash: string) {
  const hash = createPasswordHash(password);
  return hash === storedHash;
}

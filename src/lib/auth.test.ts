import test from "node:test";
import assert from "node:assert/strict";
import { createPasswordHash, verifyPassword } from "./auth";

test("hash and verify password", async () => {
  const password = "secret123";
  const hash = createPasswordHash(password);

  assert.notEqual(hash, password);
  assert.equal(verifyPassword(password, hash), true);
  assert.equal(verifyPassword("wrong-password", hash), false);
});

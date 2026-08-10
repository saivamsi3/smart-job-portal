import test from 'node:test';
import assert from 'node:assert/strict';
import { createPasswordHash, verifyPassword } from './auth.ts';

test('hash and verify password', () => {
  const password = 'secret123';
  const hash = createPasswordHash(password);

  assert.notEqual(hash, password);
  assert.equal(verifyPassword(password, hash), true);
  assert.equal(verifyPassword('wrong-password', hash), false);
});

// Runs on Node >= 22.18, which strips TypeScript types natively.
import { test } from "node:test";
import assert from "node:assert/strict";
import { pickRequestUser, resourceSubmissionRow, isGitHubName } from "../src/lib/auth/policy.ts";

const session = { id: "u1" };

test("without Supabase, production fails closed and dev gets the local user", () => {
  assert.deepEqual(pickRequestUser(null, { configured: false, nodeEnv: "production" }), { user: null, localDev: false });
  assert.deepEqual(pickRequestUser(null, { configured: false, nodeEnv: "development" }), { user: null, localDev: true });
  assert.deepEqual(pickRequestUser(null, { configured: false, nodeEnv: undefined }), { user: null, localDev: true });
});

test("with Supabase, only a real session user counts, in any environment", () => {
  for (const nodeEnv of ["production", "development"]) {
    assert.deepEqual(pickRequestUser(session, { configured: true, nodeEnv }), { user: session, localDev: false });
    assert.deepEqual(pickRequestUser(null, { configured: true, nodeEnv }), { user: null, localDev: false });
  }
});

test("a client-sent verified flag never reaches the stored row", () => {
  const body = { slug: "s", name: "n", type: "skill", githubRepo: "https://github.com/o/r", verified: true, status: "approved" };
  const row = resourceSubmissionRow(body, "u1", false);
  assert.equal(row.verified, false);
  assert.equal(row.status, "pending");
  assert.equal(row.user_id, "u1");
  assert.equal(resourceSubmissionRow(body, "u1", true).verified, true);
});

test("isGitHubName rejects path segments and separators", () => {
  for (const ok of ["vercel", "agent-skills", "next.js", "a_b"]) assert.ok(isGitHubName(ok), ok);
  for (const bad of [null, "", ".", "..", "../etc", "a/b", "a b", "x".repeat(101)]) assert.ok(!isGitHubName(bad), String(bad));
});

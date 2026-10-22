import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRepoUrl } from "../lib/stash-store.js";

test("parses GitHub URLs, with or without .git and extra path", () => {
  for (const input of [
    "https://github.com/supabase/agent-skills",
    "https://github.com/supabase/agent-skills.git",
    "  https://github.com/supabase/agent-skills/tree/main/skills  ",
  ]) {
    const r = parseRepoUrl(input);
    assert.equal(r.owner, "supabase", input);
    assert.equal(r.repo, "agent-skills", input);
    assert.equal(r.url, "https://github.com/supabase/agent-skills", input);
    assert.equal(r.source, "github", input);
  }
});

test("parses owner/repo shorthand", () => {
  assert.deepEqual(parseRepoUrl("anthropics/skills"), {
    owner: "anthropics",
    repo: "skills",
    url: "https://github.com/anthropics/skills",
    source: "github",
  });
});

test("keeps non-GitHub URLs as plain URLs", () => {
  assert.deepEqual(parseRepoUrl("https://example.com/some/page"), {
    owner: null,
    repo: null,
    url: "https://example.com/some/page",
    source: "url",
  });
  assert.equal(parseRepoUrl("a/b/c").source, "url");
});

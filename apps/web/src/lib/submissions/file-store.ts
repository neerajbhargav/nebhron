import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { getRepoRoot } from "@/lib/auth/github-verify";

export type SubmissionStatus = "pending" | "approved" | "rejected" | "draft";

function submissionsDir(type: "resources" | "articles" | "bundles") {
  const dir = join(getRepoRoot(), "data", "submissions", type);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  return dir;
}

function articleSubmissionsDir() {
  const dir = join(getRepoRoot(), "data", "article-submissions");
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  return dir;
}

export function saveResourceSubmission(payload: Record<string, unknown>) {
  const id = randomUUID();
  const file = join(submissionsDir("resources"), `${id}.json`);
  writeFileSync(
    file,
    JSON.stringify({ id, status: "pending", createdAt: new Date().toISOString(), ...payload }, null, 2) +
      "\n",
  );
  return id;
}

export function saveArticleSubmission(payload: Record<string, unknown>) {
  const id = randomUUID();
  const file = join(articleSubmissionsDir(), `${id}.json`);
  writeFileSync(
    file,
    JSON.stringify({ id, status: "pending", createdAt: new Date().toISOString(), ...payload }, null, 2) +
      "\n",
  );
  return id;
}

export function saveBundleSubmission(payload: Record<string, unknown>) {
  const id = randomUUID();
  const file = join(submissionsDir("bundles"), `${id}.json`);
  writeFileSync(
    file,
    JSON.stringify({ id, status: "pending", createdAt: new Date().toISOString(), ...payload }, null, 2) +
      "\n",
  );
  return id;
}

export function listUserSubmissions(userId: string) {
  const resources = readSubmissionDir(submissionsDir("resources"), userId);
  const articles = readSubmissionDir(articleSubmissionsDir(), userId);
  const bundles = readSubmissionDir(submissionsDir("bundles"), userId);
  return { resources, articles, bundles };
}

function readSubmissionDir(dir: string, userId: string) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      try {
        return JSON.parse(readFileSync(join(dir, f), "utf-8")) as Record<string, unknown>;
      } catch {
        return null;
      }
    })
    .filter((s): s is Record<string, unknown> => s !== null && s.userId === userId);
}

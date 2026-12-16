"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/components/auth/AuthProvider";
import styles from "../../auth/auth.module.css";

type ResourceOption = {
  slug: string;
  name: string;
  type: string;
  description: string;
};

export function PublishBundleForm({ resources }: { resources: ResourceOption[] }) {
  const router = useRouter();
  const { user, loading, configured } = useUser();
  const [slug, setSlug] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [githubRepo, setGithubRepo] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && configured && !user) {
      router.replace("/login?next=/publish/bundle");
    }
  }, [loading, configured, user, router]);

  const manifestYaml = useMemo(() => {
    const lines = [
      `name: ${slug || "my-bundle"}`,
      "version: 0.1.0",
      `description: ${description || "A curated Nebhron harness bundle"}`,
      "publisher: you",
      "agents:",
      "  - cursor",
      "  - claude",
      "resources:",
      ...selected.map((ref) => `  - ref: ${ref}`),
    ];
    if (githubRepo.trim()) {
      lines.push(`# repo: ${githubRepo.trim()}`);
    }
    return lines.join("\n");
  }, [slug, description, selected, githubRepo]);

  function toggleRef(ref: string) {
    setSelected((prev) => (prev.includes(ref) ? prev.filter((r) => r !== ref) : [...prev, ref]));
  }

  async function submit() {
    setMsg(null);
    const res = await fetch("/api/submissions/bundle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        name,
        description,
        githubRepo: githubRepo || null,
        manifestYaml,
        resourceRefs: selected,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error ?? "Submit failed");
      return;
    }
    setMsg(`Submitted (${data.storage}) · pending review. ID: ${data.id}`);
  }

  if (loading) return <main className={styles.auth}><p>Loading…</p></main>;
  if (!user && configured) return null;

  return (
    <main className={styles.auth}>
      <Link href="/publish" className={styles.hint}>
        ← Publish hub
      </Link>
      <h1 style={{ marginTop: "1rem" }}>Create bundle</h1>
      <p className={styles.lead}>
        Pick catalog resources, preview <code>nebhron.bundle.yaml</code>, and optionally link a GitHub
        repo for your bundle manifest.
      </p>

      <div className={styles.card}>
        <div className={styles.grid2}>
          <div className={styles.field}>
            <label className={styles.label}>Bundle slug</label>
            <input className={styles.input} value={slug} onChange={(e) => setSlug(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Display name</label>
            <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Description</label>
          <textarea
            className={styles.textarea}
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>GitHub repo (optional)</label>
          <input
            className={styles.input}
            value={githubRepo}
            onChange={(e) => setGithubRepo(e.target.value)}
            placeholder="https://github.com/you/my-bundle-repo"
          />
        </div>
      </div>

      <div className={styles.card}>
        <p className={styles.label}>Catalog resources</p>
        <div className={styles.choiceGrid} style={{ maxHeight: 240, overflow: "auto" }}>
          {resources.map((r) => (
            <label key={r.slug} className={styles.choice}>
              <input
                type="checkbox"
                checked={selected.includes(r.slug)}
                onChange={() => toggleRef(r.slug)}
              />
              <span>
                <strong>{r.name}</strong> · {r.type}
                <br />
                <span style={{ fontSize: "0.8125rem", color: "var(--text-tertiary)" }}>
                  {r.description.slice(0, 80)}
                  {r.description.length > 80 ? "…" : ""}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.card}>
        <p className={styles.label}>Manifest preview</p>
        <pre className={styles.preview}>{manifestYaml}</pre>
        <button
          type="button"
          className={styles.primaryBtn}
          style={{ marginTop: "1rem" }}
          onClick={submit}
          disabled={!slug || !name || selected.length === 0}
        >
          Submit bundle
        </button>
        {msg && <p className={styles.ok} style={{ marginTop: "0.75rem" }}>{msg}</p>}
      </div>
    </main>
  );
}

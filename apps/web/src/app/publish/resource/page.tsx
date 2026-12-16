"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/components/auth/AuthProvider";
import styles from "../../auth/auth.module.css";

const TYPES = ["skill", "mcp", "rule", "hook"];

export default function PublishResourcePage() {
  const router = useRouter();
  const { user, loading, configured } = useUser();
  const [repoUrl, setRepoUrl] = useState("");
  const [verifyMsg, setVerifyMsg] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);
  const [yamlPreview, setYamlPreview] = useState<string | null>(null);
  const [slug, setSlug] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState("skill");
  const [description, setDescription] = useState("");
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && configured && !user) {
      router.replace("/login?next=/publish/resource");
    }
  }, [loading, configured, user, router]);

  async function verifyRepo() {
    setVerifyMsg(null);
    setVerified(false);
    const res = await fetch("/api/github/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ repoUrl }),
    });
    const data = await res.json();
    if (!res.ok) {
      setVerifyMsg(data.error ?? "Verification failed");
      return;
    }
    setVerified(true);
    setYamlPreview(data.nebhronYamlPreview ?? null);
    setVerifyMsg(
      data.hasNebhronYaml
        ? "✓ Repo verified · nebhron.yaml found"
        : "✓ Repo verified · add nebhron.yaml at repo root (recommended)",
    );
  }

  async function submit() {
    setSubmitMsg(null);
    const res = await fetch("/api/submissions/resource", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        name,
        type,
        description,
        githubRepo: repoUrl,
        verified,
        manifest: yamlPreview ? { raw: yamlPreview } : {},
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setSubmitMsg(data.error ?? "Submit failed");
      return;
    }
    setSubmitMsg(`Submitted (${data.storage}) · pending review. ID: ${data.id}`);
  }

  if (loading) return <main className={styles.auth}><p>Loading…</p></main>;
  if (!user && configured) return null;

  return (
    <main className={styles.auth}>
      <Link href="/publish" className={styles.hint}>
        ← Publish hub
      </Link>
      <h1 style={{ marginTop: "1rem" }}>Publish resource</h1>
      <p className={styles.lead}>
        Connect a GitHub repo you own. We recommend a <code>nebhron.yaml</code> manifest at the
        repo root · see <code>docs/PUBLISHING.md</code>.
      </p>

      {!configured && (
        <div className={styles.warn}>
          Supabase not configured · submissions save to <code>data/submissions/</code> locally.
          Sign-in still required when Supabase is enabled.
        </div>
      )}

      <div className={styles.card}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="repo">
            GitHub repository URL
          </label>
          <input
            id="repo"
            className={styles.input}
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/you/my-skill"
          />
        </div>
        <button type="button" className={styles.primaryBtn} onClick={verifyRepo}>
          Verify ownership
        </button>
        {verifyMsg && (
          <p className={verified ? styles.ok : styles.error} style={{ marginTop: "0.75rem" }}>
            {verifyMsg}
          </p>
        )}
        {yamlPreview && (
          <pre className={styles.preview} style={{ marginTop: "1rem" }}>
            {yamlPreview}
          </pre>
        )}
      </div>

      <div className={styles.card}>
        <div className={styles.grid2}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="slug">
              Slug
            </label>
            <input
              id="slug"
              className={styles.input}
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="my-skill"
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="type">
              Type
            </label>
            <select
              id="type"
              className={styles.select}
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              {TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="name">
            Display name
          </label>
          <input
            id="name"
            className={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="desc">
            Description
          </label>
          <textarea
            id="desc"
            className={styles.textarea}
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={submit}
          disabled={(!configured ? !slug || !name : !verified || !slug || !name)}
        >
          Submit for review
        </button>
        {submitMsg && <p className={styles.ok} style={{ marginTop: "0.75rem" }}>{submitMsg}</p>}
      </div>
    </main>
  );
}

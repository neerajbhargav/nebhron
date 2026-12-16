"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { marked } from "marked";
import { useUser } from "@/components/auth/AuthProvider";
import styles from "../../auth/auth.module.css";

export default function PublishArticlePage() {
  const router = useRouter();
  const { user, loading, configured } = useUser();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [tags, setTags] = useState("");
  const [body, setBody] = useState(
    "---\ntitle: \nexcerpt: \ntags: []\n---\n\n## Intro\n\nYour article here.\n\n```prompt\nPaste an agent prompt block here.\n```\n",
  );
  const [preview, setPreview] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && configured && !user) {
      router.replace("/login?next=/publish/article");
    }
  }, [loading, configured, user, router]);

  const html = useMemo(() => {
    try {
      return marked.parse(body.replace(/^---[\s\S]*?---\n/m, "")) as string;
    } catch {
      return "<p>Preview unavailable</p>";
    }
  }, [body]);

  async function submit(status: "pending" | "draft") {
    setMsg(null);
    const res = await fetch("/api/submissions/article", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title,
        excerpt,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        body,
        status,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error ?? "Submit failed");
      return;
    }
    setMsg(`${status === "draft" ? "Draft" : "Submitted"} (${data.storage}) · ${data.id}`);
  }

  if (loading) return <main className={styles.auth}><p>Loading…</p></main>;
  if (!user && configured) return null;

  return (
    <main className={styles.auth}>
      <Link href="/publish" className={styles.hint}>
        ← Publish hub
      </Link>
      <h1 style={{ marginTop: "1rem" }}>Publish article</h1>
      <p className={styles.lead}>
        Markdown with frontmatter. Use fenced <code>```prompt</code> blocks for copy-paste agent
        prompts.
      </p>

      <div className={styles.card}>
        <div className={styles.grid2}>
          <div className={styles.field}>
            <label className={styles.label}>Title</label>
            <input className={styles.input} value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Slug</label>
            <input className={styles.input} value={slug} onChange={(e) => setSlug(e.target.value)} />
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Excerpt</label>
          <input className={styles.input} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Tags (comma-separated)</label>
          <input className={styles.input} value={tags} onChange={(e) => setTags(e.target.value)} />
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.ghostBtn} onClick={() => setPreview((p) => !p)}>
            {preview ? "Edit" : "Preview"}
          </button>
        </div>
        {preview ? (
          <div
            className={styles.preview}
            style={{ marginTop: "1rem" }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <textarea
            className={styles.textarea}
            style={{ marginTop: "1rem", minHeight: 280 }}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        )}
        <div className={styles.actions}>
          <button type="button" className={styles.primaryBtn} onClick={() => submit("pending")}>
            Submit for review
          </button>
          <button type="button" className={styles.ghostBtn} onClick={() => submit("draft")}>
            Save draft
          </button>
        </div>
        {msg && <p className={styles.ok} style={{ marginTop: "0.75rem" }}>{msg}</p>}
      </div>
    </main>
  );
}

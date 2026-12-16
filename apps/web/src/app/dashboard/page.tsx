"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/components/auth/AuthProvider";
import { PageWithBackground } from "@/components/PageBackground";
import styles from "../auth/auth.module.css";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, configured, githubUsername } = useUser();
  const [submissions, setSubmissions] = useState<{
    resources: unknown[];
    articles: unknown[];
    bundles: unknown[];
  } | null>(null);

  useEffect(() => {
    if (!loading && configured && !user) {
      router.replace("/login?next=/dashboard");
    }
  }, [loading, configured, user, router]);

  useEffect(() => {
    if (!user) return;
    fetch("/api/submissions/mine")
      .then((r) => (r.ok ? r.json() : null))
      .then(setSubmissions)
      .catch(() => setSubmissions({ resources: [], articles: [], bundles: [] }));
  }, [user]);

  if (loading) {
    return (
      <main className={styles.auth}>
        <p className={styles.lead}>Loading…</p>
      </main>
    );
  }

  if (!configured) {
    return (
      <main className={styles.auth}>
        <div className={styles.warn}>
          Configure Supabase to use the contributor dashboard. File-based submissions still work
          when you publish via the forms after signing in locally.
        </div>
        <Link href="/publish" className={styles.primaryBtn}>
          Go to publish
        </Link>
      </main>
    );
  }

  if (!user) return null;

  const total =
    (submissions?.resources.length ?? 0) +
    (submissions?.articles.length ?? 0) +
    (submissions?.bundles.length ?? 0);

  return (
    <main className={styles.auth}>
      <PageWithBackground page="dashboard">
      <p className={styles.eyebrow}>Contributor</p>
      <h1>Dashboard</h1>
      <p className={styles.lead}>
        {githubUsername ? `@${githubUsername}` : user.email} · {total} submission
        {total !== 1 ? "s" : ""} in queue
      </p>

      <div className={styles.dashboardGrid}>
        <Link href="/publish/resource" className={styles.actionCard}>
          <strong>Publish skill / MCP</strong>
          <p>Verify GitHub repo + submit nebhron.yaml</p>
        </Link>
        <Link href="/publish/article" className={styles.actionCard}>
          <strong>Write article</strong>
          <p>Markdown with prompt blocks</p>
        </Link>
        <Link href="/publish/bundle" className={styles.actionCard}>
          <strong>Create bundle</strong>
          <p>Pick catalog resources → harness manifest</p>
        </Link>
        <Link href="/browse" className={styles.actionCard}>
          <strong>Browse catalog</strong>
          <p>Discover harnesses to install</p>
        </Link>
      </div>

      {submissions && total > 0 && (
        <section className={styles.card} style={{ marginTop: "2rem" }}>
          <h2 style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>Your submissions</h2>
          <ul style={{ listStyle: "none", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
            {submissions.resources.map((s) => {
              const item = s as { id: string; name: string; status: string };
              return (
                <li key={item.id}>
                  Resource · {item.name} · {item.status}
                </li>
              );
            })}
            {submissions.articles.map((s) => {
              const item = s as { id: string; title: string; status: string };
              return (
                <li key={item.id}>
                  Article · {item.title} · {item.status}
                </li>
              );
            })}
            {submissions.bundles.map((s) => {
              const item = s as { id: string; name: string; status: string };
              return (
                <li key={item.id}>
                  Bundle · {item.name} · {item.status}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      </PageWithBackground>
    </main>
  );
}

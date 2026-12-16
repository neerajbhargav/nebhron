"use client";

import { useCallback, useState } from "react";
import type { UpdatesCache, UpdateCategory } from "@/lib/ai-updates/types";
import styles from "./updates-feed.module.css";

const CATEGORY_LABELS: Record<UpdateCategory, string> = {
  models: "Models",
  tools: "Tools",
  research: "Research",
  agents: "Agents",
  policy: "Policy",
  industry: "Industry",
};

export function UpdatesFeed({ initialData }: { initialData: UpdatesCache }) {
  const [data, setData] = useState(initialData);
  const [refreshing, setRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/updates");
      if (res.ok) {
        const json = (await res.json()) as UpdatesCache;
        setData(json);
      }
    } finally {
      setRefreshing(false);
    }
  }, []);

  const minutesAgo = getMinutesAgo(data.fetchedAt);

  return (
    <>
      <div className={styles.statusBar}>
        <p className={styles.lastUpdated}>
          Last updated {minutesAgo === 0 ? "just now" : `${minutesAgo} minute${minutesAgo !== 1 ? "s" : ""} ago`}
        </p>
        <button
          type="button"
          onClick={refresh}
          disabled={refreshing}
          className={styles.refreshBtn}
        >
          {refreshing ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      {data.items.length === 0 ? (
        <p className={styles.empty}>No updates available. Try refreshing.</p>
      ) : (
        <div className={styles.list}>
          {data.items.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={`${styles.category} ${styles[`cat_${item.category}`]}`}>
                  {CATEGORY_LABELS[item.category]}
                </span>
                <time className={styles.time} dateTime={item.publishedAt}>
                  {formatRelative(item.publishedAt)}
                </time>
              </div>
              <h2>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
              </h2>
              <p className={styles.excerpt}>{item.excerpt}</p>
              <div className={styles.footer}>
                <span className={styles.source}>{item.source}</span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Read →
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {data.sources.length > 0 && (
        <p className={styles.sources}>
          Sources: {data.sources.join(" · ")}
        </p>
      )}
    </>
  );
}

function getMinutesAgo(iso: string): number {
  const diff = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(diff / 60000));
}

function formatRelative(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return `${Math.max(1, Math.floor(diff / 60000))}m ago`;
  if (hours < 48) return `${hours}h ago`;
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

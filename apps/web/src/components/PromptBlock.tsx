"use client";

import { useState } from "react";
import styles from "./prompt-block.module.css";

export function PromptBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.label}>Prompt</span>
        <button type="button" onClick={copy} className={styles.copyBtn}>
          {copied ? "Copied ✓" : "Copy Prompt"}
        </button>
      </div>
      <pre className={styles.body}>{text}</pre>
    </div>
  );
}

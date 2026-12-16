"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./onboarding-banner.module.css";

const STORAGE_KEY = "nebhron_onboarding_done";

export function OnboardingBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const done = localStorage.getItem(STORAGE_KEY);
      setVisible(!done);
    } catch {
      setVisible(false);
    }
  }, []);

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className={styles.banner} role="status">
      <p>
        New to Nebhron?{" "}
        <Link href="/onboarding" className={styles.link}>
          Get started
        </Link>{" "}
        · discover harnesses or publish your own agent tooling.
      </p>
      <button type="button" className={styles.dismiss} onClick={dismiss} aria-label="Dismiss">
        ×
      </button>
    </div>
  );
}

export function markOnboardingDone() {
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* ignore */
  }
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { markOnboardingDone } from "@/components/auth/OnboardingBanner";
import { PageWithBackground } from "@/components/PageBackground";
import styles from "../auth/auth.module.css";

const GOALS = [
  { id: "discover", label: "Discover tools for my agent" },
  { id: "publish", label: "Publish my own skills or MCPs" },
  { id: "both", label: "Both · browse and contribute" },
  { id: "browse", label: "Just browsing for now" },
];

const RUNTIMES = ["cursor", "claude", "codex", "other"];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState("");
  const [runtimes, setRuntimes] = useState<string[]>([]);

  function finish(destination = "/browse") {
    markOnboardingDone();
    try {
      localStorage.setItem(
        "nebhron_onboarding_prefs",
        JSON.stringify({ goal, runtimes, completedAt: new Date().toISOString() }),
      );
    } catch {
      /* ignore */
    }
    router.push(destination);
  }

  function toggleRuntime(rt: string) {
    setRuntimes((prev) =>
      prev.includes(rt) ? prev.filter((r) => r !== rt) : [...prev, rt],
    );
  }

  return (
    <main className={styles.auth}>
      <PageWithBackground page="onboarding">
      <div className={styles.steps}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`${styles.stepDot} ${i <= step ? styles.stepDotActive : ""}`}
          />
        ))}
      </div>

      {step === 0 && (
        <>
          <p className={styles.eyebrow}>Welcome</p>
          <h1>Harness your agent</h1>
          <p className={styles.lead}>
            Nebhron is the agent marketplace · curated harnesses of skills, MCP servers, and
            rules. Install in one command, or use Easy Install if you&apos;d rather not touch
            the terminal.
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.primaryBtn} onClick={() => setStep(1)}>
              Continue
            </button>
            <button type="button" className={styles.ghostBtn} onClick={() => finish()}>
              Skip for now
            </button>
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <p className={styles.eyebrow}>Step 2 of 4</p>
          <h1>What brings you here?</h1>
          <p className={styles.lead}>Optional · helps us tailor suggestions later.</p>
          <div className={styles.choiceGrid}>
            {GOALS.map((g) => (
              <label key={g.id} className={styles.choice}>
                <input
                  type="radio"
                  name="goal"
                  value={g.id}
                  checked={goal === g.id}
                  onChange={() => setGoal(g.id)}
                />
                {g.label}
              </label>
            ))}
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.primaryBtn} onClick={() => setStep(2)}>
              Continue
            </button>
            <button type="button" className={styles.ghostBtn} onClick={() => finish()}>
              Skip for now
            </button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <p className={styles.eyebrow}>Step 3 of 4</p>
          <h1>Your runtime</h1>
          <p className={styles.lead}>Which agent platforms do you use? Select any that apply.</p>
          <div className={styles.choiceGrid}>
            {RUNTIMES.map((rt) => (
              <label key={rt} className={styles.choice}>
                <input
                  type="checkbox"
                  checked={runtimes.includes(rt)}
                  onChange={() => toggleRuntime(rt)}
                />
                {rt === "other" ? "Other / not sure yet" : rt.charAt(0).toUpperCase() + rt.slice(1)}
              </label>
            ))}
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.primaryBtn} onClick={() => setStep(3)}>
              Continue
            </button>
            <button type="button" className={styles.ghostBtn} onClick={() => finish()}>
              Skip for now
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <p className={styles.eyebrow}>Step 4 of 4</p>
          <h1>Sign in to publish</h1>
          <p className={styles.lead}>
            Browsing and installing never requires an account. Sign in with GitHub when
            you&apos;re ready to publish · we verify repo ownership before listing your work.
          </p>
          <div className={styles.actions}>
            <Link href="/login?next=/dashboard" className={styles.primaryBtn}>
              Sign in with GitHub
            </Link>
            <button type="button" className={styles.ghostBtn} onClick={() => finish()}>
              Skip for now · browse catalog
            </button>
          </div>
        </>
      )}

      <p className={styles.hint} style={{ marginTop: "2rem" }}>
        <Link href="/">← Back to home</Link>
      </p>
      </PageWithBackground>
    </main>
  );
}

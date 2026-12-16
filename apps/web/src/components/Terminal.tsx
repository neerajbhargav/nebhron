"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import styles from "./terminal.module.css";

const ASCII_LOGO = [
  "███╗   ██╗███████╗██████╗ ██╗  ██╗██████╗  ██████╗ ███╗   ██╗",
  "████╗  ██║██╔════╝██╔══██╗██║  ██║██╔══██╗██╔═══██╗████╗  ██║",
  "██╔██╗ ██║█████╗  ██████╔╝███████║██████╔╝██║   ██║██╔██╗ ██║",
  "██║╚██╗██║██╔══╝  ██╔══██╗██╔══██║██╔══██╗██║   ██║██║╚██╗██║",
  "██║ ╚████║███████╗██████╔╝██║  ██║██║  ██║╚██████╔╝██║ ╚████║",
  "╚═╝  ╚═══╝╚══════╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝",
].join("\n");

export type TermItem = {
  slug: string;
  name: string;
  type: string;
  description: string;
  href: string;
  install?: string;
};

export type TermBundle = {
  slug: string;
  version: string;
  resources: number;
  verified: boolean;
};

export type TermStats = {
  resourceCount: number;
  mcpCount: number;
  bundleCount: number;
  verifiedCount: number;
};

type Line = {
  text: string;
  color?: string;
  href?: string;
};

const MENU: { cmd: string; desc: string; run: string }[] = [
  { cmd: "browse", desc: "open the catalog", run: "browse" },
  { cmd: "bundles", desc: "curated harnesses", run: "bundles" },
  { cmd: "search <query>", desc: "query the index (mcp)", run: "search mcp" },
  { cmd: "install <bundle>", desc: "one command, whole stack", run: "install fullstack-web-dev" },
  { cmd: "doctor", desc: "verify your agent setup", run: "doctor" },
  { cmd: "docs · trending · updates · clear", desc: "", run: "docs" },
];

const C = {
  dim: "var(--text-tertiary)",
  body: "var(--text-secondary)",
  bright: "var(--text-primary)",
  accent: "var(--accent-primary)",
  ok: "var(--accent-secondary)",
  warn: "var(--accent-warning)",
};

export function Terminal({
  stats,
  bundles,
  items,
}: {
  stats: TermStats;
  bundles: TermBundle[];
  items: TermItem[];
}) {
  const router = useRouter();
  const [bootN, setBootN] = useState(0);
  const [history, setHistory] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [cmdLog, setCmdLog] = useState<string[]>([]);
  const [logIdx, setLogIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const bootLines: Line[] = [
    { text: "nebhron v0.1.0 · agent marketplace", color: C.body },
    {
      text: `index loaded · ${stats.resourceCount} resources · ${stats.mcpCount} mcps · ${stats.bundleCount} bundles`,
      color: C.body,
    },
    { text: "mcp server @nebhron/mcp · connected ✓", color: C.ok },
  ];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setBootN(bootLines.length);
      return;
    }
    const t = setInterval(() => {
      setBootN((n) => {
        if (n >= bootLines.length) {
          clearInterval(t);
          return n;
        }
        return n + 1;
      });
    }, 260);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history, bootN]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const print = useCallback((lines: Line | Line[]) => {
    const arr = Array.isArray(lines) ? lines : [lines];
    setHistory((h) => [...h, ...arr]);
  }, []);

  const go = useCallback(
    (href: string, delay = 350) => {
      print({ text: `→ opening ${href}`, color: C.dim });
      later(delay, () => router.push(href));
    },
    [print, router]
  );

  function runCommand(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    print({ text: `guest@nebhron:~$ ${cmd}`, color: C.bright });
    setCmdLog((l) => [...l, cmd]);
    setLogIdx(-1);

    const parts = cmd.toLowerCase().split(/\s+/);
    let [head, ...rest] = parts;
    if (head === "nebhron" || head === "npx") {
      [head, ...rest] = rest[0] === "nebhron" ? rest.slice(1) : rest;
    }
    const arg = rest.filter((r) => !r.startsWith("-")).join(" ");

    const nav: Record<string, string> = {
      browse: "/browse",
      catalog: "/browse",
      trending: "/trending",
      updates: "/updates",
      articles: "/articles",
      docs: "/docs/mcp-setup",
      home: "/",
    };

    if (head === "help") {
      print(
        MENU.filter((m) => m.desc).map((m) => ({
          text: `  ${m.cmd.padEnd(20)}${m.desc}`,
          color: C.body,
        }))
      );
    } else if (head === "clear") {
      setHistory([]);
    } else if (head === "bundles") {
      go("/browse?type=bundle");
    } else if (nav[head]) {
      go(nav[head]);
    } else if (head === "theme") {
      print({ text: "already dark. light mode ships later.", color: C.body });
    } else if (head === "doctor") {
      print({ text: "checking agent setup …", color: C.body });
      later(300, () =>
        print([
          { text: "  ✓ catalog index reachable", color: C.ok },
          { text: "  ✓ mcp server @nebhron/mcp responds", color: C.ok },
          { text: "  ✗ .nebhron/lock.json · not found (nothing installed yet)", color: C.warn },
          { text: "run `npx nebhron doctor` in your project for the real report", color: C.dim },
        ])
      );
    } else if (head === "search") {
      if (!arg) {
        print({ text: "usage: search <query>", color: C.warn });
        return;
      }
      const hits = items.filter((i) =>
        `${i.slug} ${i.name} ${i.description} ${i.type}`.toLowerCase().includes(arg)
      );
      if (!hits.length) {
        print({ text: `no results for "${arg}" · try broader terms or \`bundles\``, color: C.warn });
        return;
      }
      print({ text: `mcp · search(query="${arg}") → ${hits.length} result${hits.length > 1 ? "s" : ""}`, color: C.dim });
      print(
        hits.slice(0, 6).map((h) => ({
          text: `  ${h.type.toUpperCase().padEnd(10)}${h.slug}  · open`,
          color: C.accent,
          href: h.href,
        }))
      );
    } else if (head === "install" || head === "add") {
      const slug = arg.split(" ")[0];
      const b = bundles.find((x) => x.slug === slug);
      if (!b) {
        print({
          text: `bundle not found: ${slug || "<none>"} · try \`install fullstack-web-dev\``,
          color: C.warn,
        });
        return;
      }
      print({ text: `resolving ${b.slug}@${b.version} …`, color: C.body });
      later(400, () =>
        print({ text: `planning ${b.resources} resources · .cursor/mcp.json (merge) · .nebhron/lock.json`, color: C.body })
      );
      later(900, () => print({ text: `✓ plan ready · opening spec sheet`, color: C.ok }));
      later(1600, () => router.push(`/bundles/${b.slug}`));
    } else if (head === "open" && arg) {
      const hit = items.find((i) => i.slug === arg) ?? items.find((i) => i.slug.includes(arg));
      if (hit) router.push(hit.href);
      else print({ text: `not found: ${arg}`, color: C.warn });
    } else {
      print({ text: `command not found: ${head} · type \`help\``, color: C.warn });
    }
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const idx = logIdx < 0 ? cmdLog.length - 1 : Math.max(0, logIdx - 1);
      if (cmdLog[idx] !== undefined) {
        setInput(cmdLog[idx]);
        setLogIdx(idx);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (logIdx < 0) return;
      const idx = logIdx + 1;
      if (idx >= cmdLog.length) {
        setInput("");
        setLogIdx(-1);
      } else {
        setInput(cmdLog[idx]);
        setLogIdx(idx);
      }
    }
  }

  function focusInput() {
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  }

  const booted = bootN >= bootLines.length;

  return (
    <div className={styles.frame} onClick={focusInput}>
      <div className={styles.titleBar}>
        <span className={styles.dotAccent} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.titleLabel}>guest@nebhron: ~</span>
        <span className={styles.titleVersion}>v0.1.0</span>
      </div>
      <div className={styles.body} ref={bodyRef}>
        <pre className={styles.logo} aria-hidden="true">
          {ASCII_LOGO}
        </pre>
        <h1 className={styles.tagline}>HARNESS · THE AGENT MARKETPLACE</h1>

        {bootLines.slice(0, bootN).map((l, i) => (
          <div key={i} className={styles.line} style={{ color: l.color }}>
            {l.text}
          </div>
        ))}

        {booted && (
          <>
            <div className={styles.block}>
              <div className={styles.promptEcho}>$ nebhron help</div>
              {MENU.map((m) => (
                <button
                  key={m.cmd}
                  type="button"
                  className={styles.menuRow}
                  onClick={(e) => {
                    e.stopPropagation();
                    runCommand(m.run);
                  }}
                >
                  <span className={styles.menuCmd}>{"  " + m.cmd}</span>
                  <span className={styles.menuDesc}>{m.desc}</span>
                </button>
              ))}
            </div>

            <div className={styles.block}>
              <div className={styles.promptEcho}>$ nebhron ls --featured</div>
              {bundles.map((b) => (
                <button
                  key={b.slug}
                  type="button"
                  className={styles.menuRow}
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(`/bundles/${b.slug}`);
                  }}
                >
                  <span className={styles.lsSlug}>{"  " + b.slug}</span>
                  <span className={styles.lsMeta}>v{b.version}</span>
                  <span className={styles.lsMeta}>{b.resources} resources</span>
                  <span className={b.verified ? styles.lsOk : styles.lsDim}>
                    {b.verified ? "✓" : "–"}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {history.map((l, i) =>
          l.href ? (
            <button
              key={i}
              type="button"
              className={`${styles.line} ${styles.lineLink}`}
              style={{ color: l.color }}
              onClick={(e) => {
                e.stopPropagation();
                router.push(l.href!);
              }}
            >
              {l.text}
            </button>
          ) : (
            <div key={i} className={styles.line} style={{ color: l.color }}>
              {l.text}
            </div>
          )
        )}

        {booted && (
          <div className={styles.inputRow}>
            <span className={styles.promptUser}>guest@nebhron</span>
            <span className={styles.promptSep}>:~$&nbsp;</span>
            <input
              ref={inputRef}
              className={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              spellCheck={false}
              aria-label="Nebhron terminal · type a command, e.g. help"
              autoComplete="off"
              autoCapitalize="off"
            />
          </div>
        )}
      </div>
    </div>
  );
}

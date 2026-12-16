import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        fontFamily: "var(--font-mono-stack)",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <pre
        aria-hidden="true"
        style={{
          color: "var(--accent-primary)",
          fontSize: "12px",
          lineHeight: 1.3,
        }}
      >{`░░░░░ 404 ░░░░░`}</pre>
      <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
        not found · the index has no entry at this path
      </p>
      <Link
        href="/"
        style={{ color: "var(--accent-primary)", fontSize: "0.875rem" }}
      >
        cd ~ →
      </Link>
    </main>
  );
}

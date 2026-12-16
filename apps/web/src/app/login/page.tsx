"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useUser } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function LoginContent() {
  const { configured, signInWithOAuth, user, loading } = useUser();
  const params = useSearchParams();
  const next = params.get("next") ?? "/dashboard";

  if (loading) {
    return <p className="text-sm text-ink-muted">Loading…</p>;
  }

  if (user) {
    return (
      <>
        <p className="text-sm text-ink-muted">You&apos;re already signed in.</p>
        <Button asChild className="mt-4">
          <Link href={next}>Continue</Link>
        </Button>
      </>
    );
  }

  if (!configured) {
    return (
      <div className="rounded-md border border-[var(--accent-warning)] bg-[color-mix(in_srgb,var(--accent-warning)_10%,transparent)] p-4 text-sm text-ink-muted">
        <strong className="text-ink">Supabase not configured.</strong> Add{" "}
        <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
        <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
        <code className="font-mono text-xs">apps/web/.env.local</code>. You can still browse
        without signing in.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Button
        type="button"
        className="w-full"
        onClick={() => signInWithOAuth("github")}
      >
        Continue with GitHub
      </Button>
      <p className="text-xs text-ink-faint">Required for publishing. Verifies repo ownership.</p>
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => signInWithOAuth("google")}
      >
        Continue with Google
      </Button>
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => signInWithOAuth("apple")}
      >
        Continue with Apple
      </Button>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-5 py-12 lg:px-8">
      <h1 className="text-3xl font-medium tracking-tight text-ink">Sign in</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Publish skills, MCPs, articles, and bundles. GitHub login unlocks repo verification.
      </p>
      <Card className="mt-8">
        <CardContent className="pt-5">
          <Suspense fallback={<p className="text-sm text-ink-muted">Loading…</p>}>
            <LoginContent />
          </Suspense>
        </CardContent>
      </Card>
      <p className="mt-6 text-sm text-ink-faint">
        <Link href="/browse" className="hover:text-primary">
          Continue without signing in →
        </Link>
      </p>
    </main>
  );
}

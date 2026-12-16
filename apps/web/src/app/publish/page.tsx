import Link from "next/link";
import { PageWithBackground } from "@/components/PageBackground";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function PublishHubPage() {
  return (
    <main className="mx-auto max-w-[720px] px-5 py-10 lg:px-8 lg:py-14">
      <PageWithBackground page="publish">
        <h1 className="text-3xl font-medium tracking-tight text-ink">Publish to Nebhron</h1>
        <p className="mt-3 max-w-[55ch] text-sm leading-relaxed text-ink-muted">
          Share skills, MCP servers, articles, and harness bundles. GitHub sign-in verifies you
          own the repo before listing.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link href="/publish/resource">
            <Card className="h-full transition-colors hover:border-primary/40">
              <CardHeader>
                <CardTitle className="text-base">Resource</CardTitle>
                <CardDescription>
                  Skill, MCP, rule, or hook from a GitHub repo
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/publish/article">
            <Card className="h-full transition-colors hover:border-primary/40">
              <CardHeader>
                <CardTitle className="text-base">Article</CardTitle>
                <CardDescription>
                  Guides and tutorials with optional prompt blocks
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/publish/bundle">
            <Card className="h-full transition-colors hover:border-primary/40">
              <CardHeader>
                <CardTitle className="text-base">Bundle</CardTitle>
                <CardDescription>Curated harness from catalog resources</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>

        <p className="mt-8 text-sm text-ink-faint">
          New here?{" "}
          <Link href="/onboarding" className="text-ink-muted hover:text-primary">
            Take the onboarding tour
          </Link>
        </p>
      </PageWithBackground>
    </main>
  );
}

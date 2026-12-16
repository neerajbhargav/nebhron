import { getUpdates } from "@/lib/ai-updates";
import { UpdatesFeed } from "@/components/UpdatesFeed";

export const revalidate = 3600;

export default async function UpdatesPage() {
  const isBuild = process.env.NEXT_PHASE === "phase-production-build";
  const data = await getUpdates({ allowFetch: !isBuild });

  return (
    <main className="mx-auto max-w-[65ch] px-5 py-16 lg:px-8 lg:py-24">
      <header className="mb-12">
        <h1 className="text-3xl font-medium tracking-tight text-ink md:text-4xl">AI Updates</h1>
        <p className="mt-3 max-w-[55ch] text-sm leading-relaxed text-ink-muted">
          What&apos;s happening in AI: models, tools, agents, research, and policy
        </p>
      </header>
      <UpdatesFeed initialData={data} />
    </main>
  );
}

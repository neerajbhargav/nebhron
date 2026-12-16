import Link from "next/link";
import Image from "next/image";
import { CREATOR } from "@/lib/creator";
import { SocialLinks } from "@/components/SocialLinks";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About | Nebhron",
  description: `Who built Nebhron and why. ${CREATOR.shortName}, ${CREATOR.title}.`,
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[65ch] px-5 py-16 lg:px-8 lg:py-24">
      <Button asChild variant="ghost" size="sm" className="-ml-2 mb-10 text-ink-faint">
        <Link href="/">← Home</Link>
      </Button>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <div className="shrink-0 overflow-hidden border border-line">
          <Image
            src={CREATOR.photo}
            alt={CREATOR.name}
            width={96}
            height={96}
            className="h-24 w-24 object-cover"
            unoptimized
          />
        </div>
        <div>
          <h1 className="text-3xl font-medium tracking-tight text-ink">{CREATOR.shortName}</h1>
          <p className="mt-1 text-sm text-ink-muted">{CREATOR.title}</p>
          <p className="mt-0.5 font-mono text-[11px] text-ink-faint">{CREATOR.location}</p>
          <div className="mt-4">
            <SocialLinks />
          </div>
        </div>
      </div>

      <hr className="my-12 border-line" />

      <section className="space-y-4">
        <h2 className="text-xl font-medium tracking-tight text-ink">Why Nebhron?</h2>
        <p className="text-[15px] leading-relaxed text-ink-muted">{CREATOR.bio}</p>
        <p className="text-[15px] leading-relaxed text-ink-muted">{CREATOR.bioLong}</p>
      </section>

      <section className="mt-14 space-y-4">
        <h2 className="text-xl font-medium tracking-tight text-ink">Harness, not hustle</h2>
        <p className="text-[15px] leading-relaxed text-ink-muted">
          Nebhron is the agent marketplace for people who want curated harnesses: skills, MCP
          servers, and rules, without wrestling GitHub or the terminal. Browse bundles, use Easy
          Install, or let your agent run one command. Same power, fewer handoffs.
        </p>
      </section>

      <section className="mt-14 space-y-4">
        <h2 className="text-xl font-medium tracking-tight text-ink">More from Neeraj</h2>
        <ul className="space-y-2 text-sm">
          <li>
            <a
              href={CREATOR.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink"
            >
              Portfolio → neerajbhargav.com
            </a>
          </li>
          <li>
            <a
              href={CREATOR.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink"
            >
              GitHub → @neerajbhargav
            </a>
          </li>
          <li>
            <a
              href={CREATOR.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink"
            >
              LinkedIn → /in/neerajbhargav
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}

import Link from "next/link";
import { SocialLinks } from "./SocialLinks";
import { CREATOR } from "@/lib/creator";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line md:mt-24">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-10 px-5 py-14 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="space-y-2">
            <p className="font-mono text-[10px] tracking-[0.18em] text-ink-faint">HARNESS</p>
            <p className="text-sm text-ink-muted">
              Built by{" "}
              <Link href="/about" className="text-ink hover:text-ink">
                {CREATOR.shortName}
              </Link>
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
            <Link href="/browse" className="hover:text-ink">
              Browse
            </Link>
            <Link href="/about" className="hover:text-ink">
              About
            </Link>
            <Link href="/publish" className="hover:text-ink">
              Contribute
            </Link>
            <Link href="/docs/mcp-setup" className="hover:text-ink">
              MCP Setup
            </Link>
          </nav>
          <SocialLinks />
        </div>
        <p className="font-mono text-[10px] tracking-wide text-ink-faint">
          Nebhron · free &amp; open agent marketplace
        </p>
      </div>
    </footer>
  );
}

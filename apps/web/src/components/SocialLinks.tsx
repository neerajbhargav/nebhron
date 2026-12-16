"use client";

import { CREATOR, type SocialKey } from "@/lib/creator";
import { cn } from "@/lib/utils";

const LABELS: Record<SocialKey, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  website: "Website",
};

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <nav
      className={cn("flex flex-wrap items-center gap-3", compact && "gap-2")}
      aria-label="Social links"
    >
      {(Object.keys(CREATOR.social) as SocialKey[]).map((key) => (
        <a
          key={key}
          href={CREATOR.social[key]}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "text-ink-muted transition-colors hover:text-primary",
            compact ? "text-[11px]" : "text-sm",
          )}
        >
          {LABELS[key]}
        </a>
      ))}
    </nav>
  );
}

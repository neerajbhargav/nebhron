"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SocialLinks } from "./SocialLinks";
import { UserMenu } from "./auth/UserMenu";
import { cn } from "@/lib/utils";

const PRIMARY = [
  { href: "/browse", label: "Browse" },
  { href: "/browse?type=bundle", label: "Bundles" },
  { href: "/docs/mcp-setup", label: "Docs" },
];

const MORE = [
  { href: "/articles", label: "Articles" },
  { href: "/updates", label: "Updates" },
  { href: "/about", label: "About" },
  { href: "/publish", label: "Contribute" },
];

const ALL = [...PRIMARY, ...MORE];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-line bg-[#0A0A0A]/90 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1100px] items-center justify-between gap-4 px-5 lg:px-8">
        <Link href="/" className="flex shrink-0 items-baseline gap-2.5">
          <span className="font-mono text-[13px] font-medium tracking-[0.14em] text-ink">
            NEBHRON
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
            Harness
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {PRIMARY.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:block">
            <SocialLinks compact />
          </div>
          <UserMenu />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-ink-muted"
                aria-label="Open menu"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[260px] border-line bg-[#0A0A0A]">
              <nav className="mt-10 flex flex-col gap-0.5">
                {ALL.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "px-1 py-2.5 text-sm text-ink-muted transition-colors hover:text-ink",
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

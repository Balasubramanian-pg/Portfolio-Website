"use client";

import * as React from "react";
import { IconArrowRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { useLenisScroll } from "@/components/effects/lenis-provider";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Edge", target: "#edge" },
  { label: "Live Reports", target: "#live-reports" },
  { label: "Competencies", target: "#competencies" },
  { label: "Case Studies", target: "#case-studies" },
  { label: "Engagements", target: "#engagements" },
];

const MOBILE_EXTRA_ITEMS = [
  { label: "About", target: "#about" },
];

export function Navbar({ onOpenContact }: { onOpenContact: () => void }) {
  const { scrollTo } = useLenisScroll();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    scrollTo(target);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4 px-4">
      <div className="mx-auto max-w-7xl rounded-2xl border border-border bg-black/80 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.65)] transition-all duration-300">
        <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-5">
          {/* Left: Solaris-inspired Brand Mark + Name */}
          <button
            type="button"
            onClick={() => handleNavClick("#hero")}
            className="flex min-w-0 items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg cursor-pointer"
            aria-label="Scroll to top"
          >
            <svg
              viewBox="0 0 28 28"
              className="size-5 shrink-0 text-primary sm:size-6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 2v24M2 14h24M5.5 5.5l17 17M22.5 5.5l-17 17"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="14" cy="14" r="3" fill="#000000" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="truncate whitespace-nowrap text-[13px] font-semibold tracking-tight text-white sm:text-base">
              Balasubramanian PG
            </span>
          </button>

          {/* Center: Desktop Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/20 hover:text-white cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Actions + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/20 hover:text-white lg:inline-flex"
            >
              LinkedIn
            </a>

            <Button
              size="sm"
              className="h-8 shrink-0 px-3 text-xs sm:h-9 sm:px-4 sm:text-sm"
              onClick={onOpenContact}
            >
              Get In Touch
            </Button>

            {/* Two-line animated mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex size-9 flex-col items-center justify-center gap-1.5 rounded-full border border-border bg-background/60 text-white lg:hidden cursor-pointer"
            >
              <span
                className={cn(
                  "block h-0.5 w-4 rounded-full bg-current transition-transform duration-200",
                  mobileOpen && "translate-y-[4px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-4 rounded-full bg-current transition-transform duration-200",
                  mobileOpen && "-translate-y-[4px] -rotate-45"
                )}
              />
            </button>
          </div>
        </div>

        {/* Inline Expandable Mobile Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-border px-4 pb-4 pt-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {[...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleNavClick(item.target)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/15 hover:text-white cursor-pointer"
                >
                  <span>{item.label}</span>
                  <IconArrowRight className="size-4 opacity-50" />
                </button>
              ))}
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/15 hover:text-white"
              >
                <span>LinkedIn</span>
                <IconArrowRight className="size-4 opacity-50" />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

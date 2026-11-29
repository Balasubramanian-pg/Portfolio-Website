"use client";

import * as React from "react";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconCode,
  IconMail,
} from "@tabler/icons-react";
import { useLenisScroll } from "@/components/effects/lenis-provider";
import { PROFILE } from "@/data/profile";

export function Footer({ onOpenContact }: { onOpenContact: () => void }) {
  const { scrollTo } = useLenisScroll();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-[#0a0a0a]">
      {/* Solaris 4rem x 4rem #222222 Grid with Top-Fade Mask */}
      <div
        aria-hidden="true"
        className="solaris-footer-grid pointer-events-none absolute inset-0 opacity-70"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 55%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          {/* Brand Block */}
          <div className="max-w-sm space-y-4 text-center lg:text-left mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2.5">
              <svg
                viewBox="0 0 28 28"
                className="size-6 text-primary"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 2v24M2 14h24M5.5 5.5l17 17M22.5 5.5l-17 17"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="14" cy="14" r="3" fill="#0a0a0a" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="text-base font-semibold tracking-tight text-white">
                {PROFILE.name}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Business Intelligence Consultant &amp; Data Strategist architecting
              scalable Power BI, SQL, and cloud data ecosystems.
            </p>

            <div className="flex items-center justify-center gap-3 pt-1 lg:justify-start">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary/50 hover:text-white"
              >
                <IconBrandLinkedin className="size-4" />
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary/50 hover:text-white"
              >
                <IconBrandGithub className="size-4" />
              </a>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary/50 hover:text-white"
              >
                <IconCode className="size-4" />
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                aria-label="Email Balasubramanian PG"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary/50 hover:text-white cursor-pointer"
              >
                <IconMail className="size-4" />
              </button>
            </div>
          </div>

          {/* 4-Column Link Directory */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-10">
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("#edge")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Strategic Edge
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("#competencies")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Competencies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("#case-studies")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Case Studies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("#about")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
                Flagship Work
              </h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://github.com/Balasubramanian-pg/Portfolio-Projects/blob/main/Restaurant%20Price%20Evolution/Read%20Me.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Price Evolution
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Balasubramanian-pg/Portfolio-Projects/tree/main/The%20Transit%20Gap"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    The Transit Gap
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Balasubramanian-pg/Portfolio-Projects/tree/main/Weather%20FOMO"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Weather FOMO
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Balasubramanian-pg/Portfolio-Projects/tree/main/Parking%20Nomads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Urban Parking BI
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
                Repositories
              </h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://github.com/Balasubramanian-pg/SQL-Portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    SQL Portfolio
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Balasubramanian-pg/Python-EDA-ML"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Python EDA &amp; ML
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Balasubramanian-pg/Forage-Virtual-Internships"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Forage Simulations
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LeetCode Profile
                  </a>
                </li>
              </ul>
            </div>

            <div className="min-w-0">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <a
                    href={PROFILE.links.email}
                    className="break-words hover:text-white transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn Profile
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("#engagements")}
                    className="text-left whitespace-nowrap hover:text-white transition-colors cursor-pointer"
                  >
                    Consulting Scope
                  </button>
                </li>
                <li className="text-xs text-muted-foreground/75">
                  {PROFILE.location}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Status Pills & Copyright */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span className="rounded-md border border-border bg-card/60 px-2.5 py-1">
              Static Export · Zero Bloat
            </span>
            <span className="rounded-md border border-border bg-card/60 px-2.5 py-1">
              WCAG Accessible
            </span>
            <span className="rounded-md border border-border bg-card/60 px-2.5 py-1">
              Global Remote Ready
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            &copy; 2026 {PROFILE.name}. Built for speed, clarity, and executive impact.
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ECOSYSTEM_LOGOS } from "@/data/competencies";

function LogoGlyph({ id }: { id: string }) {
  switch (id) {
    case "powerbi":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="currentColor" aria-hidden="true">
          <rect x="3" y="13" width="4" height="8" rx="1" opacity="0.6" />
          <rect x="10" y="8" width="4" height="13" rx="1" opacity="0.8" />
          <rect x="17" y="3" width="4" height="18" rx="1" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v12c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
        </svg>
      );
    case "adls":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "excel":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polygon points="12 2 21 8.5 21 15.5 12 22 3 15.5 3 8.5 12 2" />
        </svg>
      );
  }
}

export function LogoStripSection() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4">
        {/* Desktop 4x2 Monochrome Grid */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="hidden grid-cols-4 gap-x-8 gap-y-8 md:grid"
        >
          {ECOSYSTEM_LOGOS.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-center gap-2.5 text-muted-foreground/80 transition-colors hover:text-white"
            >
              <LogoGlyph id={item.id} />
              <span className="text-sm font-semibold tracking-tight">
                {item.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Mobile Infinite Marquee with 20% Edge Fade */}
        <div className="md:hidden">
          <p className="mb-5 text-center text-xs font-medium text-muted-foreground">
            Enterprise stack &amp; virtual consulting experience
          </p>
          <div
            className="relative overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
            }}
          >
            <div className="animate-marquee gap-8">
              {[...ECOSYSTEM_LOGOS, ...ECOSYSTEM_LOGOS].map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="flex shrink-0 items-center gap-2 px-3 text-muted-foreground"
                >
                  <LogoGlyph id={item.id} />
                  <span className="whitespace-nowrap text-sm font-semibold">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

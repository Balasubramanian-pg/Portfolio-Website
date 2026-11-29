"use client";

import * as React from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import { ABOUT_SLIDES, PROFILE } from "@/data/profile";
import { assetPath, cn } from "@/lib/utils";

export function AboutSpotlightSection() {
  const [activeIdx, setActiveIdx] = React.useState(0);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [activeIdx]);

  const current = ABOUT_SLIDES[activeIdx];

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle Dark Pixel-Grid Background with Radial Mask */}
      <div
        aria-hidden="true"
        className="solaris-editorial-grid pointer-events-none absolute inset-0"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, black 35%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#c6ff33]">
          <span className="size-2 rounded-full bg-[#c6ff33]" />
          About &amp; Consulting Philosophy · {current.label}
        </div>

        {/* Inline Portrait Avatar + Large Editorial Quote */}
        <h2 className="text-2xl font-medium leading-snug tracking-tight text-white sm:text-3xl md:text-4xl">
          <span className="mr-3 inline-block align-middle overflow-hidden rounded-md border border-white/15 bg-card">
            <img
              src={assetPath(current.avatar)}
              alt={current.author}
              width={48}
              height={48}
              loading="lazy"
              className="size-10 object-cover object-top sm:size-12"
            />
          </span>
          &ldquo;{current.quote}&rdquo;
        </h2>

        {/* Bottom Split Row: Author Meta (Left) + 01/02/03 Progress Selector (Right) */}
        <div className="mt-12 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <span className="text-base font-semibold text-white">
                {current.author}
              </span>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card/70 px-2.5 py-0.5 text-xs text-[#c4a5ff] transition-colors hover:border-primary/50 hover:text-white"
              >
                LinkedIn
                <IconArrowUpRight className="size-3" />
              </a>
            </div>
            <div className="text-sm text-muted-foreground">
              {current.role} · {current.org}
            </div>
          </div>

          {/* 01 / 02 / 03 Animated Progress Bar Controls */}
          <div className="flex items-center gap-4">
            {ABOUT_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`View philosophy slide ${slide.index}: ${slide.label}`}
                  className="group flex w-20 flex-col items-start gap-2 text-left cursor-pointer"
                >
                  <span
                    className={cn(
                      "font-mono text-xs transition-colors",
                      isActive
                        ? "text-white font-semibold"
                        : "text-muted-foreground group-hover:text-white"
                    )}
                  >
                    {slide.index}
                  </span>
                  <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/15">
                    {isActive && (
                      <>
                        <div
                          key={`fill-${activeIdx}`}
                          className="animate-progress-fill h-full w-full bg-primary"
                        />
                        <span
                          key={`sq-${activeIdx}`}
                          className="animate-square-move absolute top-1/2 size-2 -translate-y-1/2 bg-[#c6ff33] shadow"
                        />
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

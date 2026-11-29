"use client";

import * as React from "react";
import { IconArrowRight, IconCheck } from "@tabler/icons-react";
import { BlurText } from "@/components/effects/blur-text";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { EDGE_FEATURES, type EdgeFeature } from "@/data/edge";
import { PROFILE } from "@/data/profile";

function FeatureIllustration({ motif }: { motif: EdgeFeature["svgMotif"] }) {
  switch (motif) {
    case "orbital":
      return (
        <svg
          viewBox="0 0 260 180"
          className="pointer-events-none absolute -bottom-4 -right-4 h-44 w-60 text-white/10 transition-all duration-700 ease-out group-hover:scale-105 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:text-primary/40"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="145" cy="110" rx="100" ry="44" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="145" cy="110" rx="70" ry="30" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="145" cy="110" rx="40" ry="16" stroke="#a778ff" strokeOpacity="0.5" strokeWidth="1.5" />
          <circle cx="80" cy="84" r="5" fill="#7d39eb" className="opacity-75 group-hover:opacity-100 transition-opacity" />
          <circle cx="195" cy="134" r="4" fill="#c6ff33" className="opacity-65 group-hover:opacity-100 transition-opacity" />
          <circle cx="145" cy="110" r="6" fill="#c4a5ff" className="opacity-55 group-hover:opacity-95 transition-opacity" />
        </svg>
      );
    case "layers":
      return (
        <svg
          viewBox="0 0 240 180"
          className="pointer-events-none absolute -bottom-3 -right-2 h-44 w-56 transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          {/* Bottom dark layers */}
          <polygon
            points="120,104 205,134 120,164 35,134"
            fill="#111116"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
          />
          <polygon
            points="120,76 205,106 120,136 35,106"
            fill="#17171f"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.2"
          />
          {/* Top Violet Active Layer */}
          <polygon
            points="120,46 205,76 120,106 35,76"
            fill="rgba(125,57,235,0.34)"
            stroke="#c6ff33"
            strokeWidth="1.5"
            className="transition-all duration-500 group-hover:fill-[rgba(125,57,235,0.5)]"
          />
        </svg>
      );
    case "tree":
      return (
        <svg
          viewBox="0 0 240 180"
          className="pointer-events-none absolute -bottom-2 -right-2 h-44 w-56 text-white/15 transition-all duration-700 ease-out group-hover:scale-105 group-hover:text-primary/55"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M45 130 H100 M100 130 C125 130 125 75 150 75 H195 M100 130 C125 130 125 130 195 130 M100 130 C125 130 125 162 150 162 H195"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="45" cy="130" r="6" fill="#000000" stroke="#c6ff33" strokeWidth="2" />
          <circle cx="100" cy="130" r="5" fill="#7d39eb" />
          <circle cx="195" cy="75" r="5" fill="#c6ff33" />
          <circle cx="195" cy="130" r="5" fill="#7d39eb" />
          <circle cx="195" cy="162" r="5" fill="#c4a5ff" />
        </svg>
      );
    case "cube":
      return (
        <svg
          viewBox="0 0 240 180"
          className="pointer-events-none absolute -bottom-3 -right-2 h-44 w-56 transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          {/* Dashed Isometric Grid Base */}
          <path
            d="M35 140 L120 172 L205 140 M60 128 L145 160 M95 160 L180 128"
            stroke="rgba(255,255,255,0.12)"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          {/* Floating Violet & Lime Isometric Cube */}
          <polygon
            points="120,42 168,64 120,86 72,64"
            fill="rgba(198,255,51,0.38)"
            stroke="#c6ff33"
            strokeWidth="1.4"
          />
          <polygon
            points="72,64 120,86 120,134 72,112"
            fill="rgba(125,57,235,0.42)"
            stroke="#a778ff"
            strokeWidth="1.4"
          />
          <polygon
            points="168,64 120,86 120,134 168,112"
            fill="rgba(125,57,235,0.24)"
            stroke="#7d39eb"
            strokeWidth="1.4"
          />
        </svg>
      );
  }
}

export function EdgeFeaturesSection() {
  return (
    <section id="edge" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Solaris Features Header Row */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <BlurText
              as="h2"
              text="Everything needed to architect"
              accentText="decision-grade BI"
              className="text-3xl font-semibold tracking-tight text-white md:text-5xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:text-base">
              What began as &ldquo;Data for the Terrified&rdquo; workshops has matured into
              enterprise analytics transformation, empowering leadership to act
              with conviction.
            </p>
          </div>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 shrink-0 items-center gap-2 rounded-full border border-border bg-secondary/70 px-5 text-sm font-medium text-white transition-colors hover:bg-secondary md:inline-flex"
          >
            View GitHub
            <IconArrowRight className="size-4" />
          </a>
        </div>

        {/* 2x2 Spotlight Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {EDGE_FEATURES.map((feature) => (
            <SpotlightCard key={feature.id} className="min-h-[290px]">
              <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                <div className="max-w-md space-y-3">
                  <h3 className="text-xl font-medium leading-7 text-white md:text-2xl">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>

                {feature.bullets && (
                  <ul className="mt-6 space-y-2 text-sm text-white/85">
                    {feature.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2.5">
                        <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-[#c6ff33]/15 text-[#c6ff33]">
                          <IconCheck className="size-3" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <FeatureIllustration motif={feature.svgMotif} />
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

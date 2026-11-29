"use client";

import * as React from "react";
import { IconArrowRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { LightRays } from "@/components/effects/light-rays";
import { BorderBeam } from "@/components/effects/border-beam";
import { BlurText } from "@/components/effects/blur-text";
import { useLenisScroll } from "@/components/effects/lenis-provider";
import { HeroCommandCenter } from "@/components/sections/hero-command-center";

export function HeroSection({
  onOpenContact,
  onSelectProject,
}: {
  onOpenContact: () => void;
  onSelectProject: (id: string) => void;
}) {
  const { scrollTo } = useLenisScroll();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pt-32"
    >
      {/* Solaris WebGL Cobalt Light Rays */}
      <LightRays />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        {/* Announcement Pill with BorderBeam + Sliding Dual Arrow */}
        <button
          type="button"
          onClick={onOpenContact}
          className="group relative mb-7 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/90 transition-transform hover:scale-[1.01] cursor-pointer"
        >
          <BorderBeam />
          <span className="relative z-10 rounded-full bg-[#c6ff33] px-2.5 py-0.5 text-[11px] font-semibold text-black">
            Available
          </span>
          <span className="relative z-10 text-xs text-white/90 sm:text-sm">
            BI Consulting &amp; Strategic Data Leadership
          </span>
          <span className="relative z-10 inline-flex size-4 overflow-hidden">
            <IconArrowRight className="size-4 -translate-x-0 transition-transform duration-300 group-hover:translate-x-4" />
            <IconArrowRight className="absolute size-4 -translate-x-4 text-[#c6ff33] transition-transform duration-300 group-hover:translate-x-0" />
          </span>
        </button>

        {/* Split-Color Hero H1 */}
        <BlurText
          as="h1"
          text="Transforming Complex Data into"
          accentText="Executive Strategy."
          accentClassName="text-[#c6ff33]"
          className="max-w-4xl text-balance text-center text-[40px] font-semibold leading-[1.05] tracking-tighter text-white md:text-5xl lg:text-6xl"
        />

        {/* Hero Subtitle */}
        <p className="mt-5 max-w-2xl text-pretty text-sm leading-relaxed tracking-tight text-muted-foreground lg:text-base">
          I architect scalable Power BI ecosystems, advanced SQL data models,
          and automated reporting pipelines that replace corporate guesswork with
          crisp, actionable clarity.
        </p>

        {/* Dual Pill CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" onClick={() => scrollTo("#case-studies")}>
            Explore Case Studies
          </Button>
          <Button size="lg" variant="outline" onClick={onOpenContact}>
            Get In Touch
          </Button>
        </div>

        {/* Interactive BI Command Center Mockup */}
        <HeroCommandCenter onSelectProject={onSelectProject} />
      </div>
    </section>
  );
}

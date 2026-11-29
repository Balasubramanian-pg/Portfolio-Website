"use client";

import * as React from "react";
import { IconCheck, IconInfoCircle } from "@tabler/icons-react";
import { BlurText } from "@/components/effects/blur-text";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ENGAGEMENT_TIERS } from "@/data/engagements";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

export function EngagementsSection({
  onOpenContact,
}: {
  onOpenContact: (presetScope?: string) => void;
}) {
  const [mode, setMode] = React.useState<"consulting" | "advisory">("consulting");
  const [dataSources, setDataSources] = React.useState(4);

  const tiers = ENGAGEMENT_TIERS[mode];

  const scopeLabel =
    dataSources <= 3
      ? "Core Warehouse + 1–2 Dashboards"
      : dataSources <= 7
        ? "Multi-Source ETL + Executive Suite"
        : "Enterprise ADLS Lake + Multi-Team BI";

  const sliderPercent = ((dataSources - 1) / 9) * 100;

  return (
    <section id="engagements" className="relative overflow-hidden py-20 sm:py-24">
      {/* Ambient Violet Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 -z-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-24 -z-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        {/* Centered Header + Segmented Pill Toggle */}
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center">
          <BlurText
            as="h2"
            text="Flexible engagement, scaled to"
            accentText="your data needs"
            className="text-3xl font-semibold tracking-tight text-white md:text-5xl"
          />
          <p className="mt-4 text-sm text-muted-foreground lg:text-base">
            From focused DAX &amp; SQL audits to full-stack Power BI &amp; ADLS
            ecosystems, available for consulting contracts or senior roles.
          </p>

          {/* Pill Toggle */}
          <div className="mt-7 inline-flex items-center rounded-full border border-border bg-card/80 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setMode("consulting")}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm cursor-pointer",
                mode === "consulting"
                  ? "bg-primary/20 text-white"
                  : "text-muted-foreground hover:text-white"
              )}
            >
              Consulting Scope
            </button>
            <button
              type="button"
              onClick={() => setMode("advisory")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm cursor-pointer",
                mode === "advisory"
                  ? "bg-primary/20 text-white"
                  : "text-muted-foreground hover:text-white"
              )}
            >
              Advisory &amp; Roles
              <span className="rounded-full bg-[#c6ff33] px-2 py-0.5 text-[10px] font-semibold text-black">
                Remote
              </span>
            </button>
          </div>
        </div>

        {/* 3-Column Tier Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {tiers.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <div
                key={tier.id}
                className={cn(
                  "relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-transform duration-300",
                  isHighlighted
                    ? "bg-[#7d39eb] text-white shadow-[0_24px_60px_rgba(125,57,235,0.4)]"
                    : "border border-border bg-muted/50 text-foreground backdrop-blur-md"
                )}
              >
                {/* Clean Inline Dot-Matrix Texture on Highlighted Card (no 404 image) */}
                {isHighlighted && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                )}

                <div className="relative z-10 flex flex-1 flex-col">
                  {/* Top Title + Headline */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={cn(
                          "text-base font-semibold",
                          isHighlighted ? "text-white" : "text-white"
                        )}
                      >
                        {tier.name}
                      </h3>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium",
                          isHighlighted
                            ? "bg-[#c6ff33] text-black"
                            : "bg-white/10 text-muted-foreground"
                        )}
                      >
                        {tier.badge}
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
                        {tier.headline}
                      </span>
                      <span
                        className={cn(
                          "text-xs font-mono",
                          isHighlighted
                            ? "text-white/80"
                            : "text-muted-foreground"
                        )}
                      >
                        / {tier.cadenceLabel}
                      </span>

                      {isHighlighted && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              type="button"
                              aria-label="Scope estimation details"
                              className="ml-auto inline-flex text-white/80 hover:text-white cursor-pointer"
                            >
                              <IconInfoCircle className="size-4" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent>
                            Slide below to preview typical data-source &amp;
                            dashboard scope tiers for your engagement.
                          </TooltipContent>
                        </Tooltip>
                      )}
                    </div>

                    <p
                      className={cn(
                        "mt-3 text-sm leading-relaxed",
                        isHighlighted
                          ? "text-white/85"
                          : "text-muted-foreground"
                      )}
                    >
                      {tier.description}
                    </p>
                  </div>

                  {/* Interactive Scope Slider on Highlighted Blue Card */}
                  {isHighlighted && (
                    <div className="mt-5 rounded-xl bg-black/20 p-3.5 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-white/90">
                          Data Sources: <strong className="font-mono">{dataSources}</strong>
                        </span>
                        <span className="font-mono text-[11px] text-white/80">
                          1–10+
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        step={1}
                        value={dataSources}
                        onChange={(e) => setDataSources(Number(e.target.value))}
                        aria-label="Estimate data sources in scope"
                        className="solaris-range mt-2.5 w-full rounded-full"
                        style={{
                          background: `linear-gradient(to right, #c6ff33 ${sliderPercent}%, rgba(255,255,255,0.28) ${sliderPercent}%)`,
                        }}
                      />
                      <div className="mt-2 font-mono text-[11px] text-[#c6ff33]">
                        {scopeLabel}
                      </div>
                    </div>
                  )}

                  {/* Dashed Divider */}
                  <div
                    className={cn(
                      "my-6",
                      isHighlighted
                        ? "solaris-dashed-divider-light"
                        : "solaris-dashed-divider"
                    )}
                  />

                  {/* Checklist */}
                  <ul className="space-y-2.5 text-sm">
                    {isHighlighted && (
                      <li className="flex items-start gap-2.5 font-medium text-white">
                        <IconCheck className="mt-0.5 size-4 shrink-0 text-[#c6ff33]" />
                        <span>
                          Scoped for {dataSources}{" "}
                          {dataSources === 1 ? "data source" : "data sources"}
                        </span>
                      </li>
                    )}
                    {tier.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className={cn(
                          "flex items-start gap-2.5",
                          isHighlighted
                            ? "text-white/95"
                            : "text-muted-foreground"
                        )}
                      >
                        <IconCheck
                          className={cn(
                            "mt-0.5 size-4 shrink-0",
                            isHighlighted ? "text-[#c6ff33]" : "text-[#c6ff33]"
                          )}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <div className="relative z-10 mt-8">
                  <div
                    className={cn(
                      "mb-5",
                      isHighlighted
                        ? "solaris-dashed-divider-light"
                        : "solaris-dashed-divider"
                    )}
                  />

                  {tier.action === "linkedin" ? (
                    <a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[0_0_24px_rgba(125,57,235,0.35)] transition-colors hover:bg-primary/90"
                    >
                      {tier.ctaLabel}
                    </a>
                  ) : (
                    <Button
                      variant={isHighlighted ? "light" : "default"}
                      className="w-full"
                      onClick={() =>
                        onOpenContact(
                          `${tier.name}${isHighlighted ? ` (${dataSources} sources)` : ""}`
                        )
                      }
                    >
                      {tier.ctaLabel}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

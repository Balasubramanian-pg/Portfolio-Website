"use client";

import * as React from "react";
import {
  IconChartHistogram,
  IconCloud,
  IconCode,
  IconDatabase,
  IconGitBranch,
  IconTable,
} from "@tabler/icons-react";
import { BlurText } from "@/components/effects/blur-text";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { COMPETENCIES, type Competency } from "@/data/competencies";

function CompetencyIcon({ icon }: { icon: Competency["icon"] }) {
  const cls =
    "size-6 text-white/80 transition-colors duration-300 group-hover:text-primary";
  switch (icon) {
    case "chart":
      return <IconChartHistogram className={cls} />;
    case "database":
      return <IconDatabase className={cls} />;
    case "code":
      return <IconCode className={cls} />;
    case "table":
      return <IconTable className={cls} />;
    case "git":
      return <IconGitBranch className={cls} />;
    case "cloud":
      return <IconCloud className={cls} />;
  }
}

export function CompetenciesSection() {
  return (
    <section id="competencies" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <BlurText
            as="h2"
            text="Enterprise-Grade"
            accentText="Technical Arsenal"
            className="text-3xl font-semibold tracking-tight text-white md:text-5xl"
          />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:text-base">
            Production-tested proficiency across Microsoft BI, relational data
            warehouses, Python modeling, and Azure cloud infrastructure.
          </p>
        </div>

        {/* 3x2 Capabilities Spotlight Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COMPETENCIES.map((item) => (
            <SpotlightCard key={item.id}>
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex size-12 items-center justify-center rounded-xl border border-white/10 bg-muted lg:size-14">
                      <CompetencyIcon icon={item.icon} />
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {item.subtitle}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium leading-7 text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

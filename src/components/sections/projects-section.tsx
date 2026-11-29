"use client";

import * as React from "react";
import {
  IconArrowUpRight,
  IconCode,
  IconTrendingUp,
} from "@tabler/icons-react";
import { BlurText } from "@/components/effects/blur-text";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DEEP_DIVE_PROJECTS,
  FEATURED_PROJECTS,
  SIMULATION_PROJECTS,
  type ProjectItem,
} from "@/data/projects";
import { PROFILE } from "@/data/profile";

function UseCaseSpotlightCard({
  project,
  onSelect,
  fullWidth = false,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  fullWidth?: boolean;
}) {
  return (
    <SpotlightCard className={fullWidth ? "md:col-span-2" : undefined}>
      <div className="flex h-full flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <Badge variant="subtle">{project.category}</Badge>
            <span className="font-mono text-[11px] text-muted-foreground">
              {project.clientOrOrg}
            </span>
          </div>

          <h3 className="text-xl font-medium leading-7 text-white md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#c6ff33] sm:text-sm">
            <IconTrendingUp className="size-4 shrink-0 text-[#c6ff33]" />
            <span>{project.metricHighlight}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="rounded-full border border-border bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary/20 cursor-pointer"
            >
              Inspect Details
            </button>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-3.5 py-1.5 text-xs font-medium text-[#c4a5ff] transition-colors hover:bg-primary hover:text-white"
            >
              GitHub
              <IconArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export function ProjectsSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  return (
    <section id="case-studies" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <BlurText
            as="h2"
            text="Transformative"
            accentText="Case Studies"
            className="text-3xl font-semibold tracking-tight text-white md:text-5xl"
          />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:text-base">
            Engineered to mirror the scale, multi-source ingestion, and
            quantified ROI of high-stakes consulting engagements.
          </p>
        </div>

        {/* Interactive Tabs for Featured (5), SQL & Python Labs (7), Simulations (3) */}
        <Tabs defaultValue="featured" className="flex flex-col items-center">
          <TabsList>
            <TabsTrigger value="featured">
              Flagship Cases
              <span className="font-mono text-[11px] text-[#c6ff33]">5</span>
            </TabsTrigger>
            <TabsTrigger value="deep-dive">
              SQL &amp; Python Labs
              <span className="font-mono text-[11px] text-[#c6ff33]">7</span>
            </TabsTrigger>
            <TabsTrigger value="simulations">
              Forage Simulations
              <span className="font-mono text-[11px] text-[#c6ff33]">3</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Flagship Case Studies (2x2 + Full-Width 5th Card) */}
          <TabsContent value="featured" className="w-full">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {FEATURED_PROJECTS.map((project, idx) => (
                <UseCaseSpotlightCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                  fullWidth={idx === 4}
                />
              ))}
            </div>
          </TabsContent>

          {/* Tab 2: Deep-Dive SQL & Python Labs + LeetCode Spotlight */}
          <TabsContent value="deep-dive" className="w-full space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {DEEP_DIVE_PROJECTS.map((project, idx) => (
                <UseCaseSpotlightCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                  fullWidth={idx === DEEP_DIVE_PROJECTS.length - 1}
                />
              ))}
            </div>

            {/* LeetCode Callout */}
            <SpotlightCard>
              <div className="flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#c6ff33]">
                    <IconCode className="size-4" />
                    CONTINUOUS PRACTICE
                  </div>
                  <h3 className="text-xl font-medium text-white">
                    Sharpening Analytical Logic on LeetCode
                  </h3>
                  <p className="max-w-2xl text-sm text-muted-foreground">
                    Regularly solving advanced database problems, complex joins,
                    nested subqueries, and dynamic indexing challenges.
                  </p>
                </div>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_0_24px_rgba(125,57,235,0.4)] transition-colors hover:bg-primary/90"
                >
                  View LeetCode Profile
                  <IconArrowUpRight className="size-4" />
                </a>
              </div>
            </SpotlightCard>
          </TabsContent>

          {/* Tab 3: Virtual Industry Job Simulations */}
          <TabsContent value="simulations" className="w-full">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {SIMULATION_PROJECTS.map((project) => (
                <SpotlightCard key={project.id}>
                  <div className="flex h-full flex-col justify-between p-6">
                    <div>
                      <Badge variant="subtle" className="mb-4">
                        {project.clientOrOrg}
                      </Badge>
                      <h3 className="text-lg font-medium text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-4">
                      <div className="flex items-center gap-2 text-xs text-[#c6ff33]">
                        <IconTrendingUp className="size-4 shrink-0 text-[#c6ff33]" />
                        <span>{project.metricHighlight}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="rounded-full border border-border bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary/20 cursor-pointer"
                        >
                          Details
                        </button>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1.5 text-xs font-medium text-[#c4a5ff] transition-colors hover:bg-primary hover:text-white"
                        >
                          {project.ctaLabel}
                          <IconArrowUpRight className="size-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import {
  IconArrowUpRight,
  IconCheck,
  IconTrendingUp,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ProjectItem } from "@/data/projects";
import { assetPath } from "@/lib/utils";

export function CaseStudyModal({
  project,
  open,
  onOpenChange,
}: {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2 pr-8">
            <Badge variant="subtle">{project.category}</Badge>
            <span className="font-mono text-xs text-muted-foreground">
              {project.clientOrOrg}
            </span>
          </div>
          <DialogTitle className="pt-1 text-2xl">{project.title}</DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {project.summary}
          </DialogDescription>
        </DialogHeader>

        {/* Preview Image */}
        <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#18181b]">
          <img
            src={assetPath(project.image)}
            alt={project.title}
            loading="lazy"
            className="h-52 w-full object-cover object-center sm:h-60"
          />
        </div>

        {/* Highlight Banner */}
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#c6ff33]/25 bg-[#c6ff33]/10 px-4 py-3 text-sm font-medium text-[#c6ff33]">
          <IconTrendingUp className="size-4 shrink-0 text-[#c6ff33]" />
          <span>{project.metricHighlight}</span>
        </div>

        {/* Quantified Impact Points */}
        <div className="mt-5 space-y-2.5">
          <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Key Outcomes &amp; Architecture
          </h4>
          <ul className="space-y-2 text-sm text-white/90">
            {project.impactPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <IconCheck className="mt-0.5 size-4 shrink-0 text-[#c6ff33]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tags & GitHub CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-[0_0_24px_rgba(125,57,235,0.4)] transition-colors hover:bg-primary/90"
          >
            {project.ctaLabel}
            <IconArrowUpRight className="size-4" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

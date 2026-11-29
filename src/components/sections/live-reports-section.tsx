"use client";

import * as React from "react";
import {
  IconArrowUpRight,
  IconExternalLink,
  IconHandClick,
  IconMaximize,
  IconMinimize,
  IconRefresh,
  IconTrendingUp,
} from "@tabler/icons-react";
import { BlurText } from "@/components/effects/blur-text";
import { ShineBorderFrame } from "@/components/effects/border-beam";
import { LIVE_REPORTS, type LiveReportItem } from "@/data/live-reports";
import { assetPath, cn } from "@/lib/utils";

export function LiveReportsSection() {
  const [selectedId, setSelectedId] = React.useState<string>(LIVE_REPORTS[0].id);
  const [loadedMap, setLoadedMap] = React.useState<Record<string, boolean>>({});
  const [desktopScale, setDesktopScale] = React.useState(false);
  const [mobileInteractive, setMobileInteractive] = React.useState(false);
  const [reloadNonce, setReloadNonce] = React.useState(0);

  const activeReport: LiveReportItem =
    LIVE_REPORTS.find((r) => r.id === selectedId) ?? LIVE_REPORTS[0];

  const isIframeLoaded = Boolean(loadedMap[activeReport.id]);

  const handleSelectReport = (id: string) => {
    setSelectedId(id);
    setMobileInteractive(false);
  };

  return (
    <section id="live-reports" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <BlurText
            as="h2"
            text="Interactive"
            accentText="Live Reports"
            className="text-3xl font-semibold tracking-tight text-white md:text-5xl"
          />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:text-base">
            Explore deployed analytics apps and executive BI reports directly
            inside the workspace, or pop any report open in full screen.
          </p>
        </div>

        {/* Report Selector Rail + Interactive Theater */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[310px_1fr]">
          {/* Left Selector Rail */}
          <div className="flex flex-row gap-2.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {LIVE_REPORTS.map((report) => {
              const isActive = report.id === activeReport.id;
              const isLive = Boolean(report.embedUrl);
              return (
                <button
                  key={report.id}
                  type="button"
                  onClick={() => handleSelectReport(report.id)}
                  className={cn(
                    "group flex min-w-[240px] shrink-0 flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 lg:min-w-0 cursor-pointer",
                    isActive
                      ? "border-primary/70 bg-[#120e1c] shadow-[0_0_28px_rgba(125,57,235,0.2)]"
                      : "border-white/10 bg-[#0b0b0f] hover:border-white/20 hover:bg-[#111116]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {report.category}
                      </span>
                      {isLive ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#c6ff33] px-2 py-0.5 font-mono text-[10px] font-semibold text-black">
                          <span className="size-1.5 rounded-full bg-black" />
                          LIVE
                        </span>
                      ) : (
                        <span className="rounded-full border border-primary/35 bg-primary/15 px-2 py-0.5 font-mono text-[10px] text-[#c4a5ff]">
                          CASE
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-base font-semibold text-white">
                      {report.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {report.summary}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-[#c6ff33]">
                    <IconTrendingUp className="size-3.5 shrink-0" />
                    <span className="truncate">{report.impactMetric}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Browser Theater */}
          <ShineBorderFrame className="w-full shadow-[0_24px_80px_rgba(125,57,235,0.2)]">
            {/* Browser Top Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#101014] px-3 py-2.5 sm:px-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
              </div>

              <div className="flex items-center gap-2 rounded-md border border-white/10 bg-black/50 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    activeReport.embedUrl ? "bg-[#c6ff33]" : "bg-[#a778ff]"
                  )}
                />
                <span className="max-w-[200px] truncate sm:max-w-xs">
                  {activeReport.embedUrl
                    ? activeReport.embedUrl.replace(/^https?:\/\//, "")
                    : `github.com/Balasubramanian-pg · ${activeReport.id}`}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {activeReport.embedUrl && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setLoadedMap((m) => ({ ...m, [activeReport.id]: false }));
                        setReloadNonce((n) => n + 1);
                      }}
                      title="Reload report"
                      aria-label="Reload report"
                      className="inline-flex size-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-muted-foreground transition-colors hover:text-white cursor-pointer"
                    >
                      <IconRefresh className="size-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDesktopScale((prev) => !prev)}
                      title={
                        desktopScale
                          ? "Switch to 100% native fit"
                          : "Fit wide 1440px desktop view"
                      }
                      className="hidden items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-white md:inline-flex cursor-pointer"
                    >
                      {desktopScale ? (
                        <>
                          <IconMinimize className="size-3.5 text-[#c6ff33]" />
                          100%
                        </>
                      ) : (
                        <>
                          <IconMaximize className="size-3.5 text-[#c4a5ff]" />
                          Fit 75%
                        </>
                      )}
                    </button>
                  </>
                )}

                <a
                  href={activeReport.embedUrl || activeReport.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-primary/20 px-2.5 py-1 font-mono text-[11px] text-[#c4a5ff] transition-colors hover:bg-primary hover:text-white"
                >
                  <span className="hidden sm:inline">
                    {activeReport.embedUrl ? "Open Live" : "View Repo"}
                  </span>
                  <IconExternalLink className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Viewport */}
            <div className="relative h-[520px] w-full overflow-hidden bg-[#08080a] sm:h-[600px]">
              {activeReport.embedUrl ? (
                <>
                  {!isIframeLoaded && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#08080a] text-center">
                      <div className="size-7 animate-spin rounded-full border-2 border-primary/30 border-t-[#c6ff33]" />
                      <p className="font-mono text-xs text-muted-foreground">
                        Loading {activeReport.title}...
                      </p>
                    </div>
                  )}

                  {!mobileInteractive && (
                    <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center px-4 md:hidden">
                      <button
                        type="button"
                        onClick={() => setMobileInteractive(true)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#c6ff33]/40 bg-black/85 px-4 py-2 font-mono text-xs text-[#c6ff33] shadow-lg backdrop-blur-md cursor-pointer"
                      >
                        <IconHandClick className="size-3.5" />
                        Tap to scroll &amp; interact inside report
                      </button>
                    </div>
                  )}

                  {mobileInteractive && (
                    <div className="absolute right-3 top-3 z-20 md:hidden">
                      <button
                        type="button"
                        onClick={() => setMobileInteractive(false)}
                        className="rounded-full border border-white/20 bg-black/85 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md cursor-pointer"
                      >
                        Done interacting
                      </button>
                    </div>
                  )}

                  <div
                    className={cn(
                      "h-full w-full origin-top-left transition-opacity duration-500",
                      isIframeLoaded ? "opacity-100" : "opacity-0",
                      desktopScale && "md:h-[133.333%] md:w-[133.333%] md:scale-75"
                    )}
                  >
                    <iframe
                      key={`${activeReport.id}-${reloadNonce}`}
                      src={activeReport.embedUrl}
                      title={activeReport.title}
                      loading="lazy"
                      onLoad={() =>
                        setLoadedMap((m) => ({ ...m, [activeReport.id]: true }))
                      }
                      className={cn(
                        "h-full w-full border-0 overscroll-contain",
                        !mobileInteractive &&
                          "pointer-events-none md:pointer-events-auto"
                      )}
                      allow="clipboard-write"
                    />
                  </div>
                </>
              ) : (
                /* Rich Case Study Visual Preview when no live embedUrl is attached */
                <div className="flex h-full flex-col justify-between p-6 sm:p-8">
                  <div className="relative h-64 w-full overflow-hidden rounded-xl border border-white/10 bg-[#121216] sm:h-80">
                    {activeReport.previewImage && (
                      <img
                        src={assetPath(activeReport.previewImage)}
                        alt={activeReport.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#c6ff33] px-3 py-1 font-mono text-xs font-semibold text-black">
                        {activeReport.impactMetric}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeReport.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-[11px] text-white backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div className="max-w-xl">
                      <h3 className="text-xl font-semibold text-white sm:text-2xl">
                        {activeReport.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {activeReport.summary}
                      </p>
                    </div>

                    <a
                      href={activeReport.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(125,57,235,0.4)] transition-colors hover:bg-primary/90"
                    >
                      Explore Report Files
                      <IconArrowUpRight className="size-4" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </ShineBorderFrame>
        </div>
      </div>
    </section>
  );
}

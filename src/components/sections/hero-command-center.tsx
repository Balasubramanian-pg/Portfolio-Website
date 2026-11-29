"use client";

import * as React from "react";
import {
  IconChartBar,
  IconCheck,
  IconCopy,
  IconDatabase,
  IconFilter,
  IconLayoutDashboard,
  IconPlus,
  IconShare,
  IconSparkles,
  IconTrendingUp,
} from "@tabler/icons-react";
import { ShineBorderFrame } from "@/components/effects/border-beam";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

type MockupTab = "overview" | "pipelines" | "cases";

const IMPACT_BARS = [
  { label: "UrbanEats", metric: "$500K/yr", pct: 48 },
  { label: "Transit", metric: "$8.0M/yr", pct: 86 },
  { label: "Weather", metric: "+$400K/mo", pct: 64 },
  { label: "Parking", metric: "-39% Wait", pct: 74 },
  { label: "TrendBuy", metric: "$2.1M", pct: 92 },
];

const RECENT_CASES = [
  {
    name: "Restaurant Price Evolution",
    stack: "Power BI · SQL",
    status: "Verified",
    impact: "$500K/yr Recovery",
  },
  {
    name: "The Transit Gap Analyzer",
    stack: "Spatial EDA · Python",
    status: "Verified",
    impact: "$8M/yr Projected",
  },
  {
    name: "Urban Parking Optimization",
    stack: "IoT BI · DAX",
    status: "Verified",
    impact: "-39% Search Time",
  },
  {
    name: "TikTok Regret Predictor",
    stack: "Scikit-Learn · BI",
    status: "Verified",
    impact: "$2.1M Recaptured",
  },
];

/**
 * Interactive BI Executive Command Center rendered inside Solaris's Hero Browser Frame.
 */
export function HeroCommandCenter({
  onSelectProject,
}: {
  onSelectProject?: (id: string) => void;
}) {
  const [activeTab, setActiveTab] = React.useState<MockupTab>("overview");
  const [copiedId, setCopiedId] = React.useState(false);

  const handleCopySummary = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  };

  return (
    <ShineBorderFrame className="mx-auto mt-12 w-full max-w-5xl shadow-[0_24px_80px_rgba(0,101,252,0.16)]">
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#121215] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </div>
        <div className="hidden rounded-md border border-white/10 bg-white/[0.03] px-3 py-0.5 font-mono text-[11px] text-muted-foreground sm:block">
          bi-command-center · balasubramanian.pg
        </div>
        <div className="flex items-center gap-2 text-muted-foreground" aria-hidden="true">
          <IconShare className="size-3.5" />
          <IconPlus className="size-3.5" />
          <IconCopy className="size-3.5" />
        </div>
      </div>

      {/* Dashboard Shell */}
      <div className="grid min-h-[380px] grid-cols-1 bg-[#0b0b0e] text-left md:grid-cols-[210px_1fr]">
        {/* Left Sidebar */}
        <aside className="hidden flex-col justify-between border-r border-white/10 bg-[#0e0e12] p-4 md:flex">
          <div className="space-y-5">
            <div className="flex items-center gap-2 px-2">
              <span className="inline-flex size-5 items-center justify-center rounded-md bg-primary text-[10px] font-bold text-white">
                BP
              </span>
              <span className="text-xs font-semibold text-white">
                Executive BI
              </span>
            </div>

            <div className="space-y-1 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 font-medium transition-colors cursor-pointer",
                  activeTab === "overview"
                    ? "bg-white/10 text-white"
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <IconLayoutDashboard className="size-3.5 text-primary" />
                Overview
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("pipelines")}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 font-medium transition-colors cursor-pointer",
                  activeTab === "pipelines"
                    ? "bg-white/10 text-white"
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <IconDatabase className="size-3.5 text-[#6ea8ff]" />
                ADLS &amp; SQL
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("cases")}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 font-medium transition-colors cursor-pointer",
                  activeTab === "cases"
                    ? "bg-white/10 text-white"
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <IconChartBar className="size-3.5 text-[#a9ccff]" />
                Case ROI
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-white">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Active Availability
            </div>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground">
              {PROFILE.location} · Remote
            </p>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="p-4 sm:p-6">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-white sm:text-base">
                Executive Analytics Workspace
              </h2>
              <p className="text-xs text-muted-foreground">
                Real-time portfolio metrics across Power BI, SQL, and ADLS Gen2
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex rounded-lg border border-white/10 bg-[#141418] p-0.5 md:hidden">
                {(["overview", "pipelines", "cases"] as MockupTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "rounded-md px-2 py-1 text-[11px] font-medium capitalize cursor-pointer",
                      activeTab === tab
                        ? "bg-primary text-white"
                        : "text-muted-foreground"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#16161b] px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:border-primary/50 cursor-pointer"
              >
                {copiedId ? (
                  <>
                    <IconCheck className="size-3 text-emerald-400" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <IconCopy className="size-3 text-muted-foreground" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 4 KPI Strip */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {PROFILE.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-[#131317] p-3"
              >
                <div className="text-[11px] text-muted-foreground">{stat.label}</div>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <span className="font-mono text-base font-semibold text-white sm:text-lg">
                    {stat.value}
                  </span>
                  <span className="hidden font-mono text-[10px] text-[#6ea8ff] sm:inline">
                    {stat.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic Panel Area */}
          <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Left Chart */}
            <div className="rounded-xl border border-white/10 bg-[#131317] p-4 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white">
                  {activeTab === "pipelines"
                    ? "Enterprise Stack Readiness"
                    : "Quantified Case Impact"}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#6ea8ff]">
                  <IconTrendingUp className="size-3" />
                  Verified
                </span>
              </div>

              <div className="mt-4 flex h-32 items-end justify-between gap-2.5 pt-2">
                {IMPACT_BARS.map((bar) => (
                  <div
                    key={bar.label}
                    className="flex flex-1 flex-col items-center gap-1.5"
                  >
                    <span className="font-mono text-[9px] text-muted-foreground">
                      {bar.metric}
                    </span>
                    <div className="relative flex h-20 w-full items-end overflow-hidden rounded-md bg-white/[0.04]">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-[#1447e6] via-[#0065fc] to-[#90c5ff] transition-all duration-500"
                        style={{ height: `${bar.pct}%` }}
                      />
                    </div>
                    <span className="truncate text-[10px] text-muted-foreground">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Table */}
            <div className="rounded-xl border border-white/10 bg-[#131317] p-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white">
                  {activeTab === "pipelines"
                    ? "Production Architecture Highlights"
                    : "Recent Flagship Deliverables"}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                  <IconFilter className="size-3" />
                  Top 4
                </span>
              </div>

              <div className="mt-3 divide-y divide-white/[0.06] text-xs">
                {activeTab === "pipelines" ? (
                  <>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-white">Azure Data Lake Gen2 (ADLS)</span>
                      <span className="font-mono text-[#6ea8ff]">300+ Users · 1.2K tx/day</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-white">PostgreSQL / MySQL / SSMS</span>
                      <span className="font-mono text-[#6ea8ff]">CTEs · Window · Tuning</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-white">Power BI &amp; Power Query (M)</span>
                      <span className="font-mono text-[#6ea8ff]">DAX · RLS · C-Suite</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-white">Git Release Governance</span>
                      <span className="font-mono text-[#6ea8ff]">5 Enterprise Repos</span>
                    </div>
                  </>
                ) : (
                  RECENT_CASES.map((item, idx) => {
                    const projectIds = [
                      "restaurant-price-evolution",
                      "the-transit-gap",
                      "urban-parking-optimization",
                      "tiktok-purchase-regret",
                    ];
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => onSelectProject?.(projectIds[idx])}
                        className="flex w-full items-center justify-between gap-2 py-2 text-left transition-colors hover:bg-white/[0.03] rounded px-1 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-medium text-white">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-muted-foreground">
                            {item.stack}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="hidden items-center gap-1 text-[10px] text-emerald-400 sm:inline-flex">
                            <IconSparkles className="size-3" />
                            {item.status}
                          </span>
                          <span className="font-mono text-[11px] text-[#90c5ff]">
                            {item.impact}
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ShineBorderFrame>
  );
}

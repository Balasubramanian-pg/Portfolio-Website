export interface EngagementTier {
  id: string;
  name: string;
  badge: string;
  headline: string;
  cadenceLabel: string;
  description: string;
  highlighted?: boolean;
  bullets: string[];
  ctaLabel: string;
  action: "contact" | "linkedin";
}

export const ENGAGEMENT_TIERS: Record<"consulting" | "advisory", EngagementTier[]> = {
  consulting: [
    {
      id: "bi-audit",
      name: "BI Audit & Diagnostics",
      badge: "Rapid Turnaround",
      headline: "Targeted",
      cadenceLabel: "1–2 week sprint",
      description:
        "Deep-dive remediation for slow Power BI reports, tangled DAX measures, and SQL query bottlenecks.",
      bullets: [
        "Full semantic model & DAX audit",
        "SQL & Power Query (M) bottleneck tuning",
        "Schema normalization & RLS review",
        "Prioritized executive fix roadmap",
      ],
      ctaLabel: "Request BI Audit",
      action: "contact",
    },
    {
      id: "fullstack-ecosystem",
      name: "End-to-End BI Ecosystem",
      badge: "Flagship Delivery",
      headline: "Full Stack",
      cadenceLabel: "scalable pipeline",
      description:
        "Complete data warehouse, automated ETL, and C-suite Power BI suite built for multi-department adoption.",
      highlighted: true,
      bullets: [
        "Automated Power Query / Python ETL",
        "PostgreSQL / ADLS Gen2 data modeling",
        "Executive Power BI & RLS security",
        "Git branching & release governance",
      ],
      ctaLabel: "Start an Engagement",
      action: "contact",
    },
    {
      id: "strategic-leadership",
      name: "Strategic Advisory",
      badge: "Retainer / Full-Time",
      headline: "Embedded",
      cadenceLabel: "global remote",
      description:
        "Ongoing BI leadership, stakeholder enablement, and cross-functional analytics architecture.",
      bullets: [
        "Fractional BI Lead or Senior Consultant",
        "C-suite & non-technical team workshops",
        "KPI governance & metric definitions",
        "Cross-repository release reviews",
        "Direct Bangalore / global remote sync",
        "Long-term roadmap ownership",
      ],
      ctaLabel: "Connect on LinkedIn",
      action: "linkedin",
    },
  ],
  advisory: [
    {
      id: "architecture-review",
      name: "Architecture Review",
      badge: "1-Time Advisory",
      headline: "Blueprint",
      cadenceLabel: "executive brief",
      description:
        "Vendor-neutral review of your existing data lake, SQL warehouse, and reporting governance.",
      bullets: [
        "ADLS Gen2 & warehouse topology review",
        "Cost & refresh-schedule optimization",
        "Governance & access control checklist",
        "Build-vs-buy tooling recommendations",
      ],
      ctaLabel: "Book Advisory Call",
      action: "contact",
    },
    {
      id: "dedicated-bi-lead",
      name: "Senior BI & Data Strategist",
      badge: "Full-Time / Contract",
      headline: "Dedicated",
      cadenceLabel: "immediate impact",
      description:
        "Hands-on technical execution paired with management-consulting clarity across your entire data lifecycle.",
      highlighted: true,
      bullets: [
        "4+ years C-suite Power BI ownership",
        "$500K+ proven cost-saving track record",
        "300+ user production pipeline experience",
        "1,200+ daily transaction telemetry",
      ],
      ctaLabel: "Discuss Opportunity",
      action: "contact",
    },
    {
      id: "team-enablement",
      name: "Data for the Terrified",
      badge: "Team Workshops",
      headline: "Enablement",
      cadenceLabel: "leadership training",
      description:
        "Structured workshops empowering non-technical executives and analysts to act with conviction on data.",
      bullets: [
        "Decision-first dashboard literacy",
        "Self-service Power BI best practices",
        "SQL & financial modeling playbooks",
        "Custom case studies from your domain",
        "Post-workshop adoption office hours",
        "Executive metric alignment",
      ],
      ctaLabel: "Connect on LinkedIn",
      action: "linkedin",
    },
  ],
};

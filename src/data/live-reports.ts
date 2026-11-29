export interface LiveReportItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  impactMetric: string;
  tags: string[];
  /**
   * Set embedUrl to any live web app, Vercel deployment, or Power BI Publish-to-Web URL
   * to render it as a full scrollable interactive iframe inside the Live Reports theater.
   */
  embedUrl?: string;
  /**
   * Fallback preview image & repository URL when embedUrl is not yet attached.
   */
  previewImage?: string;
  repoUrl: string;
}

export const LIVE_REPORTS: LiveReportItem[] = [
  {
    id: "hcp-segmentation",
    title: "HCP Segmentation Engine",
    category: "Commercial Analytics",
    summary:
      "Interactive healthcare professional segmentation and targeting workspace with live filtering, territory breakdown, and tier scoring.",
    impactMetric: "Live Interactive Web App",
    tags: ["Next.js", "Segmentation", "Interactive BI"],
    embedUrl: "https://hcp-segmentation.vercel.app/",
    repoUrl: "https://hcp-segmentation.vercel.app/",
  },
  {
    id: "restaurant-price-evolution",
    title: "Restaurant Price Evolution",
    category: "Margin Optimization",
    summary:
      "Multi-branch pricing elasticity and inflation benchmark report identifying $500K/year in margin recoveries across 12 UrbanEats locations.",
    impactMetric: "$500K/yr Recovery · 15% Price Parity",
    tags: ["Power BI", "SQL", "Pricing"],
    previewImage: "/images/Restaurant Menu.webp",
    repoUrl:
      "https://github.com/Balasubramanian-pg/Portfolio-Projects/blob/main/Restaurant%20Price%20Evolution/Read%20Me.md",
  },
  {
    id: "the-transit-gap",
    title: "The Transit Gap Analyzer",
    category: "Spatial Economics",
    summary:
      "Between-stops commuter leakage analysis pinpointing 10 high-potential micro-retail hubs for MetroCity Transit Authority.",
    impactMetric: "$8M/yr Upside · -12% Commute",
    tags: ["Spatial EDA", "Power BI", "Python"],
    previewImage: "/images/Transit Gaps.webp",
    repoUrl:
      "https://github.com/Balasubramanian-pg/Portfolio-Projects/tree/main/The%20Transit%20Gap",
  },
  {
    id: "urban-parking-bi",
    title: "Urban Parking Optimization",
    category: "Smart City IoT",
    summary:
      "Multi-stakeholder Power BI suite for City Mayors, Enforcement, and Merchants cutting downtown search times by 39%.",
    impactMetric: "-39% Search Time · +21% Revenue",
    tags: ["Power BI", "DAX", "IoT"],
    previewImage: "/images/Parking Optimization.webp",
    repoUrl:
      "https://github.com/Balasubramanian-pg/Portfolio-Projects/tree/main/Parking%20Nomads",
  },
  {
    id: "pwc-call-centre",
    title: "PwC Switzerland Call-Centre BI",
    category: "Executive Reporting",
    summary:
      "Multi-page Power BI executive suite tracking call-centre SLA, customer churn predictors, and diversity & inclusion diagnostics.",
    impactMetric: "C-Suite Call Centre & Churn Suite",
    tags: ["Power BI", "DAX", "Retention"],
    previewImage: "/images/Power BI.webp",
    repoUrl:
      "https://github.com/Balasubramanian-pg/Forage-Virtual-Internships/tree/main/PwC%20Switzerland%20Power%20BI%20in%20Data%20Analytics%20Virtual%20Case%20Experience",
  },
];

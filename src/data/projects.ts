export interface ProjectItem {
  id: string;
  group: "featured" | "deep-dive" | "simulation";
  category: string;
  title: string;
  clientOrOrg: string;
  summary: string;
  metricHighlight: string;
  impactPoints: string[];
  tags: string[];
  image: string;
  url: string;
  ctaLabel: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "restaurant-price-evolution",
    group: "featured",
    category: "Margin Optimization",
    title: "Restaurant Price Evolution",
    clientOrOrg: "UrbanEats Diner Chain (12 Locations)",
    summary:
      "Diagnosed reactive pricing and uncoordinated inflation adjustments causing severe margin compression across 12 regional branches.",
    metricHighlight: "$500K/yr margin recovery · 15% parity · -25% complaints",
    impactPoints: [
      "Identified $500K/year in bottom-line margin recoveries across menu tiers.",
      "Eliminated 15% price disparity between geographic branches.",
      "Reduced customer pricing complaints by 25% through competitive benchmarking.",
    ],
    tags: ["Power BI", "Pricing Strategy", "SQL", "Margin Analytics"],
    image: "/images/Restaurant Menu.webp",
    url: "https://github.com/Balasubramanian-pg/Portfolio-Projects/blob/main/Restaurant%20Price%20Evolution/Read%20Me.md",
    ctaLabel: "View Case Study",
  },
  {
    id: "the-transit-gap",
    group: "featured",
    category: "Spatial Analytics",
    title: "The Transit Gap: Between-Stops Economy",
    clientOrOrg: "MetroCity Transit Authority (1.2M Commuters)",
    summary:
      "Analyzed $15M in annual commuter revenue leakage as 30% of 1.2M riders bypassed unactivated commercial dead zones.",
    metricHighlight: "$8M/yr projected upside · 10 hubs · -12% commute times",
    impactPoints: [
      "Pinpointed 10 high-potential urban transit gaps primed for micro-retail activation.",
      "Modeled pop-up retail pods, e-mobility hubs, and evening market interventions.",
      "Unlocked $8M/year in projected economic activity while cutting commute times 12%.",
    ],
    tags: ["Spatial EDA", "Urban Economics", "Power BI", "Python"],
    image: "/images/Transit Gaps.webp",
    url: "https://github.com/Balasubramanian-pg/Portfolio-Projects/tree/main/The%20Transit%20Gap",
    ctaLabel: "View Case Study",
  },
  {
    id: "weather-fomo",
    group: "featured",
    category: "Hospitality BI",
    title: "Weather FOMO: Revenue Protection",
    clientOrOrg: "SunnyDays Resorts ($8M Annual Risk)",
    summary:
      "Mitigated volatile weather-triggered booking cancellations costing 12% of total resort revenue through risk-tiered pricing.",
    metricHighlight: "Cancellations 22% → 15% · Monthly rev $1.2M → $1.6M",
    impactPoints: [
      "Dynamic weather-risk pricing incentives slashed cancellations from 22% to 15%.",
      "Weather-contingent indoor packages grew monthly spend from $1.2M to $1.6M.",
      "Increased guest satisfaction ratings from 4.1/5 to 4.6/5.",
    ],
    tags: ["Dynamic Pricing", "Power BI", "Risk Modeling", "Hospitality"],
    image: "/images/Weather FOMO.webp",
    url: "https://github.com/Balasubramanian-pg/Portfolio-Projects/tree/main/Weather%20FOMO",
    ctaLabel: "View Case Study",
  },
  {
    id: "urban-parking-optimization",
    group: "featured",
    category: "Smart City IoT",
    title: "Urban Parking Optimization System",
    clientOrOrg: "Metropolitan Area (2.4M Population)",
    summary:
      "Addressed $28M in annual congestion losses where 22% of downtown traffic stemmed from drivers circling for parking.",
    metricHighlight: "-39% search times · +21% revenue · -15% emissions",
    impactPoints: [
      "Built multi-stakeholder Power BI views for City Mayors, Enforcement, and Merchants.",
      "Cut parking search times by 39% via predictive occupancy routing.",
      "Boosted municipal parking revenue by 21% while cutting downtown emissions 15%.",
    ],
    tags: ["IoT Ingestion", "Multi-View BI", "DAX", "Smart City"],
    image: "/images/Parking Optimization.webp",
    url: "https://github.com/Balasubramanian-pg/Portfolio-Projects/tree/main/Parking%20Nomads",
    ctaLabel: "View Case Study",
  },
  {
    id: "tiktok-purchase-regret",
    group: "featured",
    category: "E-Commerce ML",
    title: "TikTok Purchase Regret Predictor",
    clientOrOrg: "TrendBuy Inc. ($10M Return Cost)",
    summary:
      "Tackled severe 30% return rates on virally marketed fast-fashion SKUs with trend velocity decay modeling.",
    metricHighlight: "Returns 30% → 22.5% · $2.1M inventory recaptured",
    impactPoints: [
      "Built predictive regret model analyzing trend velocity decay for reorder alerts.",
      "Reduced viral SKU return rates from 30% down to 22.5%, protecting gross margin.",
      "Recaptured $2.1M in inventory value through timely algorithmic clearance.",
    ],
    tags: ["Scikit-Learn", "Behavioral ML", "Python", "Inventory BI"],
    image: "/images/Tiktok.webp",
    url: "https://github.com/Balasubramanian-pg/Portfolio-Projects/tree/main/Instagram%20VS%20Wallet",
    ctaLabel: "View Case Study",
  },
];

export const DEEP_DIVE_PROJECTS: ProjectItem[] = [
  {
    id: "chicago-crime",
    group: "deep-dive",
    category: "SQL · Spatial EDA",
    title: "Chicago Crime Exploratory Analysis",
    clientOrOrg: "Public Safety Dataset",
    summary:
      "Multi-year temporal and district-level pattern recognition analyzing arrest rates and repeat incident hotspots.",
    metricHighlight: "Multi-year district & arrest rate SQL diagnostics",
    impactPoints: [
      "Window-function time-series decomposition across Chicago policing districts.",
      "Hotspot ranking and repeat-offense correlation queries.",
    ],
    tags: ["SQL", "Spatial EDA"],
    image: "/images/1900x1200_img_4.webp",
    url: "https://github.com/Balasubramanian-pg/SQL-Portfolio/tree/main/Chicago%20Crime%20Exploratory%20Analysis",
    ctaLabel: "Explore Repository",
  },
  {
    id: "dannys-diner",
    group: "deep-dive",
    category: "PostgreSQL · RFM",
    title: "Danny's Diner: Customer Segmentation",
    clientOrOrg: "Loyalty & Cohort Case",
    summary:
      "Customer lifetime value (CLV) scoring, loyalty tier transitions, and basket affinity analysis via complex CTEs.",
    metricHighlight: "CLV scoring, cohort retention & basket affinity",
    impactPoints: [
      "Multi-stage CTEs computing pre- and post-membership spend velocity.",
      "Rank-ordered first-purchase and repeat-item affinity tables.",
    ],
    tags: ["PostgreSQL", "RFM Cohorts"],
    image: "/images/Danny's Diner.webp",
    url: "https://github.com/Balasubramanian-pg/SQL-Portfolio/tree/main/Danny's%20Diner%20Exploratory%20Analysis",
    ctaLabel: "Explore Repository",
  },
  {
    id: "automotive-price",
    group: "deep-dive",
    category: "SQL · Valuation",
    title: "Automotive Price Analysis",
    clientOrOrg: "Secondary Vehicle Market",
    summary:
      "Evaluating feature depreciation curves, engine specifications, and secondary vehicle market valuation drivers.",
    metricHighlight: "Feature depreciation & pricing driver segmentation",
    impactPoints: [
      "Powertrain and body-style price elasticity grouping.",
      "Outlier cleaning and regression-ready feature table preparation.",
    ],
    tags: ["SQL", "Regression Prep"],
    image: "/images/Automotive.webp",
    url: "https://github.com/Balasubramanian-pg/SQL-Portfolio/tree/main/Car%20Price",
    ctaLabel: "Explore Repository",
  },
  {
    id: "collapsed-banks",
    group: "deep-dive",
    category: "Python · Financial EDA",
    title: "Collapsed Banks Stock Analysis",
    clientOrOrg: "Regional Banking Crisis",
    summary:
      "Time-series evaluation of systemic liquidity stress signals and equity drawdowns during regional banking crises.",
    metricHighlight: "Drawdown & liquidity stress signal detection",
    impactPoints: [
      "Rolling volatility and maximum drawdown benchmarking in Pandas.",
      "Cross-bank correlation clustering ahead of insolvency events.",
    ],
    tags: ["Python", "Financial EDA"],
    image: "/images/Banks.webp",
    url: "https://github.com/Balasubramanian-pg/Python-EDA-ML/tree/main/Collapsed",
    ctaLabel: "Explore Repository",
  },
  {
    id: "cs-universities",
    group: "deep-dive",
    category: "SQL · Benchmarking",
    title: "Computer Science: Global Academic Ranking",
    clientOrOrg: "Higher Education Index",
    summary:
      "Multi-dimensional ranking index assessing publication citations, faculty ratios, and research ROI.",
    metricHighlight: "Weighted citation & faculty ROI benchmarking",
    impactPoints: [
      "Normalized composite scoring across global CS departments.",
      "Regional research output and citation efficiency comparisons.",
    ],
    tags: ["SQL", "Benchmarking"],
    image: "/images/CS College.webp",
    url: "https://github.com/Balasubramanian-pg/SQL-Portfolio/tree/main/CS%20Universities%20-%20A%20comprehensive%20Data%20Analysis",
    ctaLabel: "Explore Repository",
  },
  {
    id: "miles-in-motion",
    group: "deep-dive",
    category: "SQL · Operations",
    title: "Miles in Motion: Runner Experience",
    clientOrOrg: "Delivery Logistics",
    summary:
      "Delivery logistics, runner pacing trends, and customer satisfaction correlations across operational milestones.",
    metricHighlight: "Pacing variance & SLA fulfillment diagnostics",
    impactPoints: [
      "Clean string/timestamp normalization on messy operational logs.",
      "Runner speed, cancellation root-cause, and order-volume KPIs.",
    ],
    tags: ["SQL", "Experience Analytics"],
    image: "/images/Marathon.webp",
    url: "https://github.com/Balasubramanian-pg/SQL-Portfolio/blob/main/Runner%20&%20Customer%20Experience/Read%20Me.md",
    ctaLabel: "Explore Repository",
  },
  {
    id: "balanced-tree",
    group: "deep-dive",
    category: "SQL · Retail Sales",
    title: "Balanced Tree: Apparel Sales Analysis",
    clientOrOrg: "Apparel Retail",
    summary:
      "Top-selling product mix evaluation, seasonal discount penetration, and gross revenue margin contributions.",
    metricHighlight: "SKU mix, discount penetration & gross margin",
    impactPoints: [
      "Category-level revenue share and discount erosion breakdown.",
      "Transaction basket percentile distribution via SQL windowing.",
    ],
    tags: ["SQL", "Retail Sales"],
    image: "/images/Balanced Tree.webp",
    url: "https://github.com/Balasubramanian-pg/SQL-Portfolio/tree/main/Balanced%20Tree%20Sales",
    ctaLabel: "Explore Repository",
  },
];

export const SIMULATION_PROJECTS: ProjectItem[] = [
  {
    id: "quantium",
    group: "simulation",
    category: "Forage Virtual Case",
    title: "Data Analytics Virtual Internship",
    clientOrOrg: "Quantium",
    summary:
      "Conducted supermarket transaction data analysis, customer purchasing habit segmentation, and trial store performance benchmarking.",
    metricHighlight: "Trial vs control store uplift & chip category segmentation",
    impactPoints: [
      "Cleaned and merged transaction + customer demographic datasets.",
      "Evaluated trial store layout uplift against matched control stores.",
    ],
    tags: ["Customer Segmentation", "A/B Uplift", "Retail Analytics"],
    image: "/images/Data Science.webp",
    url: "https://github.com/Balasubramanian-pg/Forage-Virtual-Internships/tree/main/Quanitium%20Data%20Analytics%20Virtual%20Experience",
    ctaLabel: "Review Case Study",
  },
  {
    id: "pwc-switzerland",
    group: "simulation",
    category: "Forage Virtual Case",
    title: "Power BI in Data Analytics",
    clientOrOrg: "PwC Switzerland",
    summary:
      "Developed executive call-centre performance dashboards, customer retention predictors, and diversity & inclusion diagnostic models.",
    metricHighlight: "C-suite Call Centre, Churn & D&I Power BI suite",
    impactPoints: [
      "Designed multi-page Power BI executive reporting with custom DAX KPIs.",
      "Surfaced churn risk drivers and gender-equity promotion bottlenecks.",
    ],
    tags: ["Power BI", "DAX", "Retention", "Executive Reporting"],
    image: "/images/Power BI.webp",
    url: "https://github.com/Balasubramanian-pg/Forage-Virtual-Internships/tree/main/PwC%20Switzerland%20Power%20BI%20in%20Data%20Analytics%20Virtual%20Case%20Experience",
    ctaLabel: "Review Case Study",
  },
  {
    id: "accenture",
    group: "simulation",
    category: "Forage Virtual Case",
    title: "Strategy Consulting Virtual Experience",
    clientOrOrg: "Accenture",
    summary:
      "Evaluated digital content category profitability, conducted client discovery workshops, and prepared data-backed executive presentations.",
    metricHighlight: "Content profitability model & executive deck",
    impactPoints: [
      "Consolidated multi-table social content engagement feeds.",
      "Delivered strategic recommendations for top-performing content verticals.",
    ],
    tags: ["Strategy Consulting", "Data Storytelling", "Executive Deck"],
    image: "/images/Strategy Consulting.webp",
    url: "https://github.com/Balasubramanian-pg/Forage-Virtual-Internships/tree/main/Accenture%20Strategy%20Consulting",
    ctaLabel: "Review Case Study",
  },
];

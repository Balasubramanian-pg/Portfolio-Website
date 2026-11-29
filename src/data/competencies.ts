export interface Competency {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: "chart" | "database" | "code" | "table" | "git" | "cloud";
}

export const COMPETENCIES: Competency[] = [
  {
    id: "power-bi",
    title: "Power BI & Power Platform",
    subtitle: "4+ Years Experience",
    description:
      "Authoring C-suite executive dashboards, automated Power Query (M) ETL pipelines, complex DAX KPI models, and enterprise Row-Level Security (RLS).",
    tags: ["DAX", "Power Query (M)", "Star Schema", "RLS"],
    icon: "chart",
  },
  {
    id: "sql-warehousing",
    title: "SQL & Enterprise Warehousing",
    subtitle: "Enterprise Architecture",
    description:
      "Writing modular, tuned queries with CTEs, stored procedures, window functions, and indexing strategies across PostgreSQL, MySQL, and SSMS.",
    tags: ["PostgreSQL", "MySQL", "SSMS", "Query Tuning"],
    icon: "database",
  },
  {
    id: "python-engineering",
    title: "Python Data Engineering",
    subtitle: "ETL & Modeling",
    description:
      "Deploying Pandas, NumPy, and Scikit-learn for exploratory analysis, predictive statistical modeling, and automated Selenium extraction pipelines.",
    tags: ["Pandas", "Scikit-Learn", "Selenium", "Statistical EDA"],
    icon: "code",
  },
  {
    id: "excel-vba",
    title: "Advanced Excel & VBA",
    subtitle: "Financial Analytics",
    description:
      "Architecting dynamic financial models with Power Pivot, VBA automation macros, rapid-turnaround reconciliations, and sensitivity scenarios.",
    tags: ["Power Pivot", "VBA Macros", "Scenario Modeling", "Margin Variance"],
    icon: "table",
  },
  {
    id: "git-governance",
    title: "Git & Release Governance",
    subtitle: "Release Management",
    description:
      "Managing structured Git branching workflows across 5 enterprise Power Platform repositories for clean rollbacks, peer reviews, and schema tracking.",
    tags: ["Git Branching", "CI/CD Sync", "Schema Versioning"],
    icon: "git",
  },
  {
    id: "azure-adls",
    title: "Azure Data Lake Gen2",
    subtitle: "Cloud Infrastructure",
    description:
      "Administering resilient ADLS Gen2 data lakes and production ETL pipelines serving 300+ enterprise users and 1,200+ daily transactions.",
    tags: ["ADLS Gen2", "Cloud ETL", "Scalable Storage"],
    icon: "cloud",
  },
];

export interface EcosystemLogo {
  id: string;
  name: string;
  category: string;
}

export const ECOSYSTEM_LOGOS: EcosystemLogo[] = [
  { id: "powerbi", name: "Power BI", category: "BI Platform" },
  { id: "postgresql", name: "PostgreSQL", category: "Data Warehouse" },
  { id: "adls", name: "Azure ADLS", category: "Cloud Lake" },
  { id: "python", name: "Python", category: "ML & ETL" },
  { id: "excel", name: "Excel & VBA", category: "Financial Modeling" },
  { id: "quantium", name: "Quantium", category: "Virtual Case" },
  { id: "pwc", name: "PwC Switzerland", category: "Virtual Case" },
  { id: "accenture", name: "Accenture", category: "Strategy Case" },
];

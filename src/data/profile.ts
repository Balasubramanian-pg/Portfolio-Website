export interface AboutSlide {
  id: string;
  index: string;
  label: string;
  quote: string;
  author: string;
  role: string;
  org: string;
  avatar: string;
}

export const PROFILE = {
  name: "Balasubramanian PG",
  shortRole: "BI Consultant & Data Strategist",
  email: "balupg51@gmail.com",
  location: "Bangalore, India",
  availability: "Open to Remote Globally",
  availabilityStatus: "Available for BI Consulting & Analytics",
  portrait: "/images/Me.webp",
  links: {
    linkedin: "https://www.linkedin.com/in/balasubramanianpg2022/",
    github: "https://github.com/Balasubramanian-pg",
    leetcode: "https://leetcode.com/u/Balasubramanian_PG/",
    email: "mailto:balupg51@gmail.com",
  },
  heroStats: [
    { label: "C-Suite BI Dashboards", value: "4+ Yrs", delta: "Power BI & DAX" },
    { label: "Identified Cost Savings", value: "$500K+", delta: "Margin Recovery" },
    { label: "Production ETL Users", value: "300+", delta: "ADLS Gen2" },
    { label: "Daily Transactions", value: "1,200+", delta: "Automated Sync" },
  ],
} as const;

export const ABOUT_SLIDES: AboutSlide[] = [
  {
    id: "conviction",
    index: "01",
    label: "Conviction",
    quote:
      "I don't sugarcoat. I build. I diagnose. I deliver. I operate at the high-leverage intersection of data, strategy, and executive decision-making.",
    author: "Balasubramanian PG",
    role: "BI Consultant & Data Strategist",
    org: "Bangalore, India · Global Remote",
    avatar: "/images/Me.webp",
  },
  {
    id: "methodology",
    index: "02",
    label: "Methodology",
    quote:
      "I break down intricate business bottlenecks into sequential, data-driven solutions, pairing technical precision with commercial insight across pricing, HRMS, and architecture audits.",
    author: "Balasubramanian PG",
    role: "Procedural Problem Solver",
    org: "SQL · Power BI · Power Platform",
    avatar: "/images/Me.webp",
  },
  {
    id: "ambition",
    index: "03",
    label: "Vision",
    quote:
      "My ambition is focused: to operate as part management consultant, part platform architect, and a leader who thinks like a data scientist and executes like an enterprise strategist.",
    author: "Balasubramanian PG",
    role: "Enterprise Analytics Architect",
    org: "Available for Consulting & Leadership",
    avatar: "/images/Me.webp",
  },
];

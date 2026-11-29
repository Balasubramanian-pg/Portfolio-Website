export interface EdgeFeature {
  id: string;
  title: string;
  description: string;
  bullets?: string[];
  svgMotif: "orbital" | "layers" | "tree" | "cube";
}

export const EDGE_FEATURES: EdgeFeature[] = [
  {
    id: "strategic-vision",
    title: "Technical clarity with strategic vision",
    description:
      "I don't build isolated reports; I architect holistic data ecosystems designed to support corporate strategy from raw tabular transactions to boardroom decisions.",
    bullets: [
      "Holistic BI ecosystems aligned to KPIs",
      "Executive-ready visual hierarchy",
      "Zero corporate guesswork",
    ],
    svgMotif: "orbital",
  },
  {
    id: "fullstack-bi",
    title: "Full-stack BI implementation",
    description:
      "Beyond dashboard styling, I engineer end-to-end business intelligence architecture, from automated acquisition, schema normalization, and governance to performant DAX models and user adoption.",
    svgMotif: "layers",
  },
  {
    id: "process-driven",
    title: "Process-driven problem solver",
    description:
      "Ambiguous business dilemmas are systematically dismantled into rigorous, step-by-step analytical pipelines that solve root-cause operational inefficiencies.",
    bullets: [
      "Root-cause bottleneck diagnosis",
      "Sequential analytical pipelines",
      "Auditable, reproducible logic",
    ],
    svgMotif: "tree",
  },
  {
    id: "business-impact",
    title: "Results-oriented business impact",
    description:
      "Every pipeline is benchmarked directly against financial and operational outcomes, cutting report turnaround by 70%, boosting data accuracy by 40%, and surfacing $500K+ in savings.",
    svgMotif: "cube",
  },
];

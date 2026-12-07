import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Deterministic MCP, POPIA Sec 71 & Enterprise AI Research",
  description:
    "Reference architecture for deterministic Multi-Agent MCP and POPIA Section 71 HITL controls, verified field data from 179 clinics across 26 countries, B-BBEE Level 1 procurement math, and /calculator model specifications.",
  alternates: {
    canonical: "https://techfusion-ventures.xyz/research",
  },
  openGraph: {
    title:
      "Deterministic MCP, POPIA Sec 71 & Enterprise AI Research | Techfusion Automata",
    description:
      "Reference architecture for deterministic MCP + POPIA Section 71 HITL controls, verified field data (n=179 clinics across 26 countries), and transparent ROI model formulas.",
    url: "https://techfusion-ventures.xyz/research",
    siteName: "Techfusion Automata (Pty) Ltd",
    type: "article",
    images: [
      {
        url: "/techfusion_automata_jpg.jpeg",
        width: 1200,
        height: 630,
        alt: "Techfusion Automata Deterministic MCP & POPIA Section 71 Research",
      },
    ],
  },
};

export default function ResearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

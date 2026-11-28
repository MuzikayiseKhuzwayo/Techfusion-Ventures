import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise Automation ROI & B-BBEE 135% Procurement Calculator",
  description:
    "Estimate what manual document processing, case handling, and audit rework cost your organization in ZAR, USD, GBP, or EUR—plus your 135% B-BBEE Level 1 procurement recognition value.",
  alternates: {
    canonical: "https://techfusion-ventures.xyz/calculator",
  },
  openGraph: {
    title:
      "Enterprise Automation ROI & B-BBEE 135% Procurement Calculator | Techfusion Automata",
    description:
      "Plug in four operational numbers to estimate direct staff hours reclaimed, conservative audit rework avoidance, payback period, and 135% B-BBEE Level 1 procurement value.",
    url: "https://techfusion-ventures.xyz/calculator",
    siteName: "Techfusion Automata (Pty) Ltd",
    type: "website",
    images: [
      {
        url: "/techfusion_automata_jpg.jpeg",
        width: 1200,
        height: 630,
        alt: "Techfusion Automata Enterprise ROI & B-BBEE 135% Calculator",
      },
    ],
  },
};

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

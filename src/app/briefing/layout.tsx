import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pre-Call Executive Briefing",
  description:
    "Watch our 5-minute executive briefing on how Techfusion Automata engineers owned B2B lead-gen systems, deterministic document pipelines, self-hosted AI, and sovereign commercial infrastructure.",
  alternates: {
    canonical: "https://techfusion-ventures.xyz/briefing",
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Pre-Call Executive Briefing | Techfusion Automata",
    description:
      "5-minute briefing on our 4 portable engineering principles, live reference engine telemetry, and verified B2B client outcomes across 3 continents.",
    images: ["/briefing-vsl-poster.jpg"],
  },
};

export default function BriefingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

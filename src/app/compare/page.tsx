import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

const PAGE_URL = "https://techfusion-ventures.xyz/compare";

export const metadata: Metadata = {
  title: "Enterprise AI & Software Engineering Comparisons (South Africa)",
  description:
    "Side-by-side procurement, POPIA Section 71(3) HITL architecture, R0/seat licensing, and B-BBEE Level 1 (135%) comparisons between Techfusion Automata (Pty) Ltd and Tier-1 SIs or USD SaaS vendors.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Enterprise AI & Software Engineering Comparisons | Techfusion Automata (Pty) Ltd",
    description:
      "Compare Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07, B-BBEE Level 1 EME) against global SIs and USD-billed SaaS platforms.",
  },
};

const COMPARISONS = [
  {
    href: "/compare/techfusion-vs-accenture-bbd-entelect",
    eyebrow: "Enterprise AI & SI Benchmark",
    title: "Techfusion Automata vs. Accenture, Deloitte, BBD & Entelect",
    summary:
      "Direct comparison across B-BBEE Level 1 (135%) procurement recognition, POPIA Section 71(3) HITL architecture, R0/seat client-owned IP transfer, and 5-day pilot delivery cadence.",
    cta: "Read Full SI Comparison",
  },
  {
    href: "/pricing#custom-crm-erp-tco",
    eyebrow: "25–60 Seat TCO Model",
    title: "R0-Per-Seat Owned ZAR CRM/ERP vs. USD-Billed SaaS",
    summary:
      "Total cost of ownership breakdown eliminating USD/ZAR FX exposure and compounding per-seat fees with native Sage, Xero, PayFast, and WhatsApp API integrations.",
    cta: "Inspect CRM/ERP TCO Table",
  },
  {
    href: "/services/government-solutions#popia-sec71-hitl-matrix",
    eyebrow: "POPIA Section 71(3) Governance",
    title: "Human-in-the-Loop vs. Human-in-the-Name Override Matrix",
    summary:
      "Architectural contrast between token rubber-stamping and mandatory hold-state override gates across credit scoring, HR screening, and automated tender vetting.",
    cta: "Inspect POPIA Sec 71(3) Matrix",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Enterprise AI & Software Engineering Comparisons | Techfusion Automata (Pty) Ltd",
      description:
        "Procurement, POPIA Section 71(3) HITL, and TCO comparisons for South African enterprise and public-sector buyers.",
      isPartOf: { "@id": "https://techfusion-ventures.xyz/#website" },
      about: { "@id": "https://techfusion-ventures.xyz/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://techfusion-ventures.xyz" },
        { "@type": "ListItem", position: 2, name: "Compare", item: PAGE_URL },
      ],
    },
  ],
};

export default function CompareIndexPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl min-h-[70vh] space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-dark">
          Buyer Benchmarks &middot; CIPC 2026/399837/07 &middot; B-BBEE Level 1 (135%)
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
          Vendor &amp; Architecture Comparisons
        </h1>
        <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
          Transparent procurement, governance, and TCO benchmarks comparing{" "}
          <strong>Techfusion Automata (Pty) Ltd</strong> against global system integrators and
          USD-billed SaaS platforms for South African enterprises and public-sector institutions.
        </p>
      </header>

      <section aria-labelledby="comparison-directory-heading" className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <h2 id="comparison-directory-heading" className="sr-only">
          Published Comparison Guides
        </h2>
        {COMPARISONS.map((item) => (
          <article
            key={item.href}
            className="glass-panel rounded-lg p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-foreground/60">
                {item.eyebrow}
              </p>
              <h3 className="text-lg font-semibold text-accent-light leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.summary}</p>
            </div>
            <div>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-light underline underline-offset-4 hover:text-white transition-colors"
              >
                {item.cta} &rarr;
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="border-t border-surface-200 pt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/compare/techfusion-vs-accenture-bbd-entelect"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent-light text-background text-sm font-semibold hover:bg-white transition-colors"
        >
          Techfusion vs. Accenture, Deloitte, BBD &amp; Entelect
        </Link>
        <Link
          href="/contact?doc=bid-pack"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-surface-100 border border-surface-200 text-accent-light text-sm font-medium hover:border-accent-dark transition-colors"
        >
          Request Private SCM Bid Pack
        </Link>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm text-foreground/80 hover:text-accent-light transition-colors"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Free 30-Min Scoping Call</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </section>
    </div>
  );
}

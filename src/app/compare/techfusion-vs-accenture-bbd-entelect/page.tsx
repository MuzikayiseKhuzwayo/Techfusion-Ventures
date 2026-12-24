import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

const PAGE_URL =
  "https://techfusion-ventures.xyz/compare/techfusion-vs-accenture-bbd-entelect";

export const metadata: Metadata = {
  title: "Techfusion Automata vs. Accenture, Deloitte, BBD & Entelect (South Africa)",
  description:
    "Compare Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07, B-BBEE Level 1 135% EME, Microsoft Verified Partner ID 7188030) against Accenture, Deloitte, BBD, and Entelect on POPIA Section 71(3) HITL architecture, R0/seat IP ownership, and 5-day pilot delivery.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Techfusion Automata vs. Accenture, Deloitte, BBD & Entelect",
    description:
      "Side-by-side procurement, POPIA Section 71(3) HITL, R0/seat licensing, and delivery cadence benchmark for South African enterprise AI buyers.",
  },
};

const COMPARISON_ROWS = [
  {
    dimension: "B-BBEE Procurement",
    techfusion:
      "Level 1 B-BBEE 100% Black Youth-Owned EME (135% recognition, CIPC 2026/399837/07)",
    tierOneSi: "Varies by group structure / multi-layer equity",
  },
  {
    dimension: "POPIA Sec 71(3) Architecture",
    techfusion:
      "Built-in HITL override gates, plain-language logic audit trail, representation workflow",
    tierOneSi: "Custom enterprise governance add-on",
  },
  {
    dimension: "Internal CRM / ERP Licensing",
    techfusion: "R0/seat client-owned architecture (full IP transfer)",
    tierOneSi: "Often bundled with per-seat SaaS / ongoing managed retainers",
  },
  {
    dimension: "Initial Delivery",
    techfusion: "Fixed-scope 5-day architecture pilot -> production SLA",
    tierOneSi: "Multi-month discovery & committee cycles",
  },
  {
    dimension: "OEM & Security Posture",
    techfusion:
      "Microsoft Verified Partner (ID 7188030); ISO/IEC 27001 & 42001 aligned preparation pack (not certified); onshore AWS af-south-1 / Azure SA North residency",
    tierOneSi:
      "Global multi-tier partner practices with enterprise compliance overhead billed to project budgets",
  },
];

const DECISION_SIGNALS = [
  {
    title: "Choose Techfusion Automata (Pty) Ltd when...",
    points: [
      "You need 135% B-BBEE Level 1 EME procurement recognition inside Total Measured Procurement Spend (TMPS) backed by CIPC 2026/399837/07.",
      "You are shipping automated credit scoring, HR screening, or supplier vetting and require enforceable POPIA Section 71(3) HITL hold-state override gates rather than advisory slide decks.",
      "You want R0/seat internal CRM/ERP or AI workflow ownership with 100% source IP transfer into your private repository.",
      "You want senior systems engineers shipping a fixed-scope 5-day architecture pilot before committing to a production SLA.",
    ],
  },
  {
    title: "Choose a Global / Tier-1 SI when...",
    points: [
      "You are running a multi-year, multi-country SAP/Oracle ERP replacement requiring hundreds of billable consultants across regional offices.",
      "Procurement policy mandates a global Big-4 brand sign-off for board-level transformation programmes regardless of rate-card overhead.",
      "You prefer long-term managed staff augmentation across legacy enterprise portfolios rather than focused deterministic AI and sovereign software builds.",
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Techfusion Automata vs. Accenture, Deloitte, BBD & Entelect | Techfusion Automata (Pty) Ltd",
      description:
        "Side-by-side comparison of Techfusion Automata (Pty) Ltd against Accenture, Deloitte, BBD, and Entelect for South African POPIA Section 71(3) AI and sovereign software delivery.",
      isPartOf: { "@id": "https://techfusion-ventures.xyz/#website" },
      about: { "@id": "https://techfusion-ventures.xyz/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://techfusion-ventures.xyz" },
        { "@type": "ListItem", position: 2, name: "Compare", item: "https://techfusion-ventures.xyz/compare" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Techfusion vs. Accenture, BBD & Entelect",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How does Techfusion Automata compare to Accenture, Deloitte, BBD, and Entelect on B-BBEE procurement recognition?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07) is a 100% Black Youth-Owned Exempted Micro Enterprise (EME) with B-BBEE Level 1 Contributor status, delivering 135% B-BBEE procurement recognition inside TMPS. Global and Tier-1 SI structures vary by group equity layers.",
          },
        },
        {
          "@type": "Question",
          name: "How does Techfusion Automata handle POPIA Section 71(3) differently from custom enterprise SI add-ons?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every Techfusion AI decision pipeline ships with built-in POPIA Section 71(3) Human-in-the-Loop hold-state override gates, logging a named human approver ID, plain-language factor driver explanation (Section 71(3)(b)), and contest/representation escalation SLA (Section 71(3)(a)), alongside ISO/IEC 27001 and 42001 aligned preparation packs (not certified).",
          },
        },
        {
          "@type": "Question",
          name: "Does Techfusion Automata charge per-seat licensing on internal CRM or ERP builds?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Techfusion Automata delivers R0/seat client-owned architectures with full IP transfer into the client's private repository, starting from a fixed-scope 5-day architecture pilot leading into a production SLA.",
          },
        },
        {
          "@type": "Question",
          name: "Why build a R0/seat custom internal CRM or ERP in South Africa instead of paying HubSpot or Salesforce per-seat USD fees?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "HubSpot and Salesforce price upper tiers in USD per seat, exposing South African teams of 20 to 500+ users to linear licence inflation and ZAR/USD exchange-rate volatility. Techfusion Automata builds R0/seat client-owned internal CRM/ERP systems hosted in AWS af-south-1 (Cape Town) with native Sage, Xero, PayFast/Yoco, and WhatsApp Business API integrations and 135% B-BBEE Level 1 procurement recognition.",
          },
        },
      ],
    },
  ],
};

export default function TechfusionVsSiComparePage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl min-h-[70vh] space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-xs font-mono text-foreground/60">
        <Link href="/" className="hover:text-accent-light">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/compare" className="hover:text-accent-light">
          Compare
        </Link>{" "}
        / <span className="text-accent-light">Techfusion vs. Accenture, BBD &amp; Entelect</span>
      </nav>

      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-dark">
          Enterprise AI &amp; Procurement Benchmark &middot; CIPC 2026/399837/07 &middot; B-BBEE Level 1 (135%)
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
          Techfusion Automata vs. Accenture, Deloitte, BBD &amp; Entelect
        </h1>
        <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
          An objective architecture and procurement comparison for South African CTOs, Chief
          Information Officers, and Supply Chain Management (SCM) officers evaluating{" "}
          <strong>Techfusion Automata (Pty) Ltd</strong> (
          <code className="font-mono">techfusion-ventures.xyz</code> &middot; Microsoft Verified
          Partner ID <code className="font-mono">7188030</code>) against global and Tier-1 system
          integrators for POPIA Section 71(3) AI systems and sovereign internal software.
        </p>
      </header>

      <section aria-labelledby="si-comparison-matrix-heading" className="glass-panel rounded-lg p-6 sm:p-8 space-y-5">
        <div className="space-y-2">
          <h2 id="si-comparison-matrix-heading" className="text-2xl font-semibold text-accent-light">
            Side-by-Side Procurement &amp; Architecture Matrix
          </h2>
          <p className="text-sm text-foreground/75">
            Evaluated across B-BBEE procurement credit, statutory POPIA Section 71(3) safeguards,
            software IP licensing, and time-to-pilot.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-surface-200 text-foreground/65 font-mono text-xs uppercase">
                <th className="py-2.5 pr-4">Dimension</th>
                <th className="py-2.5 pr-4">Techfusion Automata (Pty) Ltd (techfusion-ventures.xyz)</th>
                <th className="py-2.5">Global / Tier-1 SI Shops (Accenture, Deloitte, BBD, Entelect)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200/60">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <td className="py-3.5 pr-4 font-medium text-accent-light align-top whitespace-nowrap">
                    {row.dimension}
                  </td>
                  <td className="py-3.5 pr-4 text-foreground/90 align-top">{row.techfusion}</td>
                  <td className="py-3.5 text-foreground/75 align-top">{row.tierOneSi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="fit-guidance-heading" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <h2 id="fit-guidance-heading" className="sr-only">
          Buyer Fit Guidance
        </h2>
        {DECISION_SIGNALS.map((card) => (
          <article key={card.title} className="glass-panel rounded-lg p-6 space-y-4">
            <h3 className="text-xl font-semibold text-accent-light">{card.title}</h3>
            <ul className="list-disc list-inside space-y-2.5 text-sm text-foreground/80 leading-relaxed">
              {card.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section
        id="r0-seat-crm-erp-tco"
        aria-labelledby="r0-seat-tco-heading"
        className="glass-panel rounded-lg p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-accent-dark">
            ZAR/USD Volatility &amp; Data Sovereignty
          </p>
          <h2 id="r0-seat-tco-heading" className="text-2xl font-semibold text-accent-light">
            R0/Seat Custom Internal CRM &amp; ERP vs. HubSpot / Salesforce
          </h2>
          <p className="text-sm text-foreground/80 leading-relaxed">
            For South African mid-market teams with 20–500+ staff, warehouse, or field operators,
            USD-denominated SaaS seat fees compound linearly while forcing fragile third-party
            middleware for local tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-surface-200 bg-surface-100/60 p-5 space-y-2">
            <h3 className="text-base font-semibold text-accent-light">Zero Per-Seat Escalation</h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Eliminate recurring USD/seat HubSpot or Salesforce bills. Onboard 5 or 500 internal
              users on flat cloud infrastructure with 100% client repository ownership.
            </p>
          </div>
          <div className="rounded-lg border border-surface-200 bg-surface-100/60 p-5 space-y-2">
            <h3 className="text-base font-semibold text-accent-light">Native South African Stack</h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Direct API hooks into Sage, Xero, PayFast/Yoco, and WhatsApp Business API—removing
              USD Zapier/Make middleware chains from critical operational flows.
            </p>
          </div>
          <div className="rounded-lg border border-surface-200 bg-surface-100/60 p-5 space-y-2">
            <h3 className="text-base font-semibold text-accent-light">Onshore POPIA Residency</h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Deploy in AWS Africa (Cape Town, <code className="font-mono">af-south-1</code>) or
              Azure South Africa North with ISO/IEC 27001 &amp; 42001 aligned preparation packs
              (not certified; aligned) and 5–14 day pilot delivery.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="popia-link-callout-heading" className="glass-panel rounded-lg p-6 space-y-3">
        <h2 id="popia-link-callout-heading" className="text-xl font-semibold text-accent-light">
          Inspect the Enforceable POPIA Section 71(3) HITL Matrix
        </h2>
        <p className="text-sm text-foreground/80 leading-relaxed">
          Review how Techfusion Automata enforces mandatory hold-state override gates (Human-in-the-Loop)
          versus token rubber-stamping (Human-in-the-Name) across credit scoring, HR screening, and
          automated tender vetting—including named human approver IDs, plain-language{" "}
          <code className="font-mono">Sec 71(3)(b)</code> factor explanations, and{" "}
          <code className="font-mono">Sec 71(3)(a)</code> representation SLAs.
        </p>
        <div>
          <Link
            href="/services/government-solutions#popia-sec71-hitl-matrix"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-light underline underline-offset-4 hover:text-white transition-colors"
          >
            View POPIA Sec 71(3) Human-in-the-Loop vs. Human-in-the-Name Matrix &rarr;
          </Link>
        </div>
      </section>

      <section className="border-t border-surface-200 pt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/contact?doc=bid-pack"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent-light text-background text-sm font-semibold hover:bg-white transition-colors"
        >
          Request Private SCM Bid Pack
        </Link>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-surface-100 border border-surface-200 text-accent-light text-sm font-medium hover:border-accent-dark transition-colors"
        >
          Pricing &amp; Engagement Models
        </Link>
        <Link
          href="/calculator"
          className="text-sm text-foreground/80 hover:text-accent-light underline underline-offset-4 transition-colors"
        >
          B-BBEE 135% &amp; ROI Calculator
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

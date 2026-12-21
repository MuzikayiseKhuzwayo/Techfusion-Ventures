import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

const PAGE_URL = "https://techfusion-ventures.xyz/pricing";

export const metadata: Metadata = {
  title: "Pricing, Engagement Models & SLA Baselines",
  description:
    "Transparent ZAR/USD engagement phases, R0/seat sovereign licensing, 99.5%+ SRE SLA baselines, and 135% B-BBEE Level 1 procurement recognition from Techfusion Automata (Pty) Ltd.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Pricing, Engagement Models & SLA Baselines | Techfusion Automata (Pty) Ltd",
    description:
      "Commercial delivery phases, R0/seat sovereign software licensing, incident response SLAs, and 135% B-BBEE Level 1 procurement recognition.",
  },
};

const ENGAGEMENT_PHASES = [
  {
    id: "cognition-audit-blueprint",
    phase: "Phase 1",
    title: "Enterprise Cognition Audit & Unified Contract Blueprint",
    duration: "2–4 weeks",
    billing: "Scoped per ToR (ZAR / USD)",
    summary:
      "Operational discovery, deterministic MCP tool contract design, POPIA Section 71 compliance mapping, and phased ROI blueprint.",
    href: "/contact?service=cognition-infrastructure",
    cta: "Scope Phase 1",
  },
  {
    id: "deterministic-build-hitl",
    phase: "Phase 2",
    title: "Deterministic MCP Shell, Gateway & POPIA Sec 71 HITL Build",
    duration: "6–10 weeks",
    billing: "Scoped per ToR (ZAR / USD)",
    summary:
      "Production engineering of model-agnostic AI gateways, schema-typed MCP verification shells, and non-rubber-stamp Human-in-the-Loop adjudication queues.",
    href: "/architecture",
    cta: "Inspect Architecture",
  },
  {
    id: "managed-sre-and-eval-retainer",
    phase: "Phase 3",
    title: "Managed Application, Continuous Eval CI/CD & 24/7 SRE Retainer",
    duration: "Ongoing monthly SLA",
    billing: "R0 / seat licence tax · Scoped retainer",
    summary:
      "99.5%+ uptime target (verified on CS-02 Dubstrata), continuous regression evals, model-swap readiness, and tiered incident response with 100% client IP ownership.",
    href: "/case-studies/managed-production-crm",
    cta: "Read CS-01 Proof",
  },
  {
    id: "public-sector-tender-mandate",
    phase: "Institutional",
    title: "Public-Sector & UN/NGO Turnkey Mandate",
    duration: "Per RFP / ToR schedule",
    billing: "Quoted per RFP · 135% B-BBEE Level 1",
    summary:
      "CSD-aligned delivery for South African government departments, SOEs, and international development agencies with private CIPC, SARS Tax PIN, and B-BBEE verification pack.",
    href: "/contact?doc=bid-pack",
    cta: "Request SCM Bid Pack",
  },
];

const SLA_TIERS = [
  { severity: "Sev 1 — Critical", target: "1 hour", scope: "Production outage or security/compliance incident" },
  { severity: "Sev 2 — High", target: "4 hours", scope: "Degraded pipeline throughput or partial connector failure" },
  { severity: "Sev 3 — Standard", target: "Next Business Day (NBD)", scope: "Non-blocking defects, enhancements, and routine changes" },
];

const RESIDENCY_REGIONS = [
  "AWS Africa (Cape Town, af-south-1)",
  "Microsoft Azure South Africa North (Johannesburg)",
  "Sovereign Client On-Premise / Self-Hosted GPU VPC",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Pricing, Engagement Models & SLA Baselines | Techfusion Automata (Pty) Ltd",
      description:
        "Transparent engagement phases, R0/seat sovereign licensing, 99.5%+ SRE SLA baselines, and 135% B-BBEE Level 1 procurement recognition.",
      isPartOf: { "@id": "https://techfusion-ventures.xyz/#website" },
      about: { "@id": "https://techfusion-ventures.xyz/#organization" },
    },
    {
      "@type": "OfferCatalog",
      "@id": `${PAGE_URL}#offers`,
      name: "Techfusion Automata Commercial Engagement Models",
      url: PAGE_URL,
      provider: { "@id": "https://techfusion-ventures.xyz/#organization" },
      itemListElement: [
        {
          "@type": "Offer",
          name: "Phase 1: Enterprise Cognition Audit & Unified Contract Blueprint",
          description:
            "2–4 week architecture audit and unified MCP contract blueprint, scoped per Terms of Reference (ZAR/USD).",
          url: "https://techfusion-ventures.xyz/contact?service=cognition-infrastructure",
        },
        {
          "@type": "Offer",
          name: "Phase 2: Deterministic MCP Shell, Gateway & POPIA Sec 71 HITL Build",
          description:
            "6–10 week deterministic AI gateway, MCP shell, and POPIA Section 71 HITL build, scoped per Terms of Reference (ZAR/USD).",
          url: "https://techfusion-ventures.xyz/architecture",
        },
        {
          "@type": "Offer",
          name: "Phase 3: Managed Application, Continuous Eval CI/CD & 24/7 SRE Retainer",
          description:
            "Ongoing monthly SRE retainer with 99.5%+ uptime target, Sev 1 1-hour response, and R0/seat software licence fee.",
          price: "0",
          priceCurrency: "ZAR",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "0",
            priceCurrency: "ZAR",
            unitText: "per-seat software licence fee",
          },
          url: "https://techfusion-ventures.xyz/case-studies/managed-production-crm",
        },
        {
          "@type": "Offer",
          name: "Executive 30-Minute Scoping & Architecture Session",
          price: "0",
          priceCurrency: "ZAR",
          url: BOOKING_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Techfusion Automata charge per-seat software licence fees on custom CRM or AI deployments?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Managed open-source and sovereign cloud deployments carry R0/seat ($0/seat) software licence fees. Source code is committed to the client's private repository with 100% client IP ownership, eliminating recurring per-seat SaaS tax as teams scale.",
          },
        },
        {
          "@type": "Question",
          name: "How does B-BBEE Level 1 135% procurement recognition affect contract value in South Africa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07) is a 100% Black Youth-Owned B-BBEE Level 1 EME. Every R650,000 of annual contract spend qualifies for R877,500 in recognised B-BBEE procurement spend (+R227,500 preferential surplus) inside Total Measured Procurement Spend (TMPS).",
          },
        },
        {
          "@type": "Question",
          name: "Are commercial fees available in both ZAR and USD?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Commercial fees are scoped per Terms of Reference (ToR) or RFP specification and invoiced in ZAR (SARS 15% VAT compliant) for South African mandates or USD/GBP/EUR for international and UN/NGO programmes.",
          },
        },
      ],
    },
  ],
};

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl min-h-[70vh] space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-dark">
          Commercial Baselines &middot; CIPC 2026/399837/07 &middot; B-BBEE Level 1 (135%)
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
          Pricing, Engagement Models &amp; SLA Baselines
        </h1>
        <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
          Commercial fees are scoped per Terms of Reference (ToR), RFP specification, or
          architecture brief in <strong>ZAR</strong> (South Africa) or{" "}
          <strong>USD / GBP / EUR</strong> (international &amp; UN/NGO mandates). Delivery phase
          durations, <code className="font-mono text-accent-light">R0 / seat</code> licensing
          terms, and verified SLA baselines below are published without registration.
        </p>
      </header>

      {/* Commercial Highlights */}
      <section aria-labelledby="commercial-baselines-heading" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <h2 id="commercial-baselines-heading" className="sr-only">
          Published Commercial Baselines
        </h2>
        <div className="glass-panel rounded-lg p-6 space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-foreground/55">
            Software Licence Tax
          </p>
          <p className="text-3xl font-bold text-accent-light tabular-nums">R0 / seat</p>
          <p className="text-sm text-foreground/75">
            Zero per-seat SaaS fees on managed sovereign deployments (<Link href="/case-studies/managed-production-crm" className="underline">CS-01 proof</Link>).
          </p>
        </div>

        <div className="glass-panel rounded-lg p-6 space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-foreground/55">
            B-BBEE Recognition
          </p>
          <p className="text-3xl font-bold text-accent-light tabular-nums">135%</p>
          <p className="text-sm text-foreground/75">
            Level 1 Contributor, 100% Black Youth-Owned EME for TMPS procurement scorecards.
          </p>
        </div>

        <div className="glass-panel rounded-lg p-6 space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-foreground/55">
            Managed SRE Target
          </p>
          <p className="text-3xl font-bold text-accent-light tabular-nums">99.5%+</p>
          <p className="text-sm text-foreground/75">
            Verified on CS-02 Dubstrata 24/7 Managed SRE retainer with 1-hour Sev 1 response.
          </p>
        </div>
      </section>

      {/* Engagement Phases */}
      <section aria-labelledby="engagement-phases-heading" className="space-y-6">
        <div className="space-y-2">
          <h2 id="engagement-phases-heading" className="text-2xl font-semibold text-accent-light">
            Structured Delivery Phases
          </h2>
          <p className="text-sm text-foreground/75">
            Matched to <code className="font-mono">/pricing.json</code>. Every engagement starts
            with a complimentary 30-minute architecture &amp; scoping session (R0 / $0).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ENGAGEMENT_PHASES.map((tier) => (
            <article
              key={tier.id}
              className="glass-panel rounded-lg p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="uppercase tracking-wider text-accent-light">{tier.phase}</span>
                  <span className="text-foreground/60 tabular-nums">{tier.duration}</span>
                </div>
                <h3 className="text-lg font-semibold text-accent-light leading-snug">
                  {tier.title}
                </h3>
                <p className="text-xs font-mono text-foreground/65">{tier.billing}</p>
                <p className="text-sm text-foreground/80 leading-relaxed">{tier.summary}</p>
              </div>
              <div>
                <Link
                  href={tier.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-light underline underline-offset-4 hover:text-white transition-colors"
                >
                  {tier.cta} &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* B-BBEE 135% Benchmark */}
      <section aria-labelledby="bbbee-benchmark-heading" className="glass-panel rounded-lg p-6 sm:p-8 space-y-5">
        <div className="space-y-2">
          <h2 id="bbbee-benchmark-heading" className="text-2xl font-semibold text-accent-light">
            B-BBEE Level 1 (135%) Procurement Recognition Benchmark
          </h2>
          <p className="text-sm text-foreground/80 leading-relaxed">
            South African corporate and public-sector buyers contracting Techfusion Automata (Pty)
            Ltd claim <strong>135%</strong> of annual contract spend inside Total Measured
            Procurement Spend (TMPS).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-surface-200 text-foreground/65 font-mono text-xs uppercase">
                <th className="py-2.5 pr-4">Annual Contract Spend (ZAR)</th>
                <th className="py-2.5 pr-4">Recognised B-BBEE Spend (135%)</th>
                <th className="py-2.5">Preferential Surplus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200/60 tabular-nums">
              <tr>
                <td className="py-3 pr-4 font-medium text-accent-light">R 650,000</td>
                <td className="py-3 pr-4">R 877,500</td>
                <td className="py-3 text-accent-light">+R 227,500</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-accent-light">R 1,000,000</td>
                <td className="py-3 pr-4">R 1,350,000</td>
                <td className="py-3 text-accent-light">+R 350,000</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm text-foreground/75">
          Model custom ZAR, USD, GBP, or EUR volumes in our{" "}
          <Link href="/calculator" className="underline text-accent-light">
            interactive ROI &amp; B-BBEE 135% Calculator
          </Link>
          .
        </p>
      </section>

      {/* SLA & Data Residency */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-semibold text-accent-light">
            Incident Response SLA Targets
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-surface-200 text-foreground/65 font-mono text-xs uppercase">
                  <th className="py-2 pr-3">Severity</th>
                  <th className="py-2 pr-3">Target</th>
                  <th className="py-2">Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200/60">
                {SLA_TIERS.map((row) => (
                  <tr key={row.severity}>
                    <td className="py-2.5 pr-3 font-medium text-accent-light whitespace-nowrap">
                      {row.severity}
                    </td>
                    <td className="py-2.5 pr-3 font-mono tabular-nums whitespace-nowrap">
                      {row.target}
                    </td>
                    <td className="py-2.5 text-foreground/75">{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-foreground/75 leading-relaxed pt-2 border-t border-surface-200/60">
            Composite MCP dependency chains (LLM &rarr; stateless remote MCP gateway &rarr; tool
            server &rarr; ERP/DB) run at a <strong className="text-accent-light">99.5%+</strong>{" "}
            baseline (or scoped <strong className="text-accent-light">99.9%&ndash;99.99%</strong>{" "}
            multi-provider failover) with OAuth 2.1 scoped token revocation and deterministic HITL
            degradation on tool timeout.{" "}
            <Link href="/architecture#composite-mcp-sla" className="underline text-accent-light">
              Inspect composite MCP tiers &rarr;
            </Link>
          </p>
        </div>

        <div className="glass-panel rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-semibold text-accent-light">
            POPIA Residency &amp; Governance
          </h2>
          <ul className="list-disc list-inside space-y-2 text-sm text-foreground/80">
            {RESIDENCY_REGIONS.map((region) => (
              <li key={region}>{region}</li>
            ))}
          </ul>
          <p className="text-sm text-foreground/75 leading-relaxed pt-2 border-t border-surface-200/60">
            Deployments follow POPIA Section 71 HITL adjudication controls, PAIA Section 51
            workflows, and ISO/IEC 42001 &amp; ISO/IEC 27001 aligned preparation packs (available
            privately to procurement teams).
          </p>
        </div>
      </section>

      {/* Primary CTAs */}
      <section className="border-t border-surface-200 pt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/calculator"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent-light text-background text-sm font-semibold hover:bg-white transition-colors"
        >
          Open ROI &amp; B-BBEE Calculator
        </Link>
        <Link
          href="/contact?doc=bid-pack"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-surface-100 border border-surface-200 text-accent-light text-sm font-medium hover:border-accent-dark transition-colors"
        >
          Request Private SCM Bid Pack
        </Link>
        <Link
          href="/architecture"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm text-foreground/80 hover:text-accent-light underline underline-offset-4 transition-colors"
        >
          Full System Architecture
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

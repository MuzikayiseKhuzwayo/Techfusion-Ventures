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
  "Microsoft Azure South Africa West (Cape Town)",
  "Sovereign Client On-Premise / Self-Hosted GPU VPC",
];

const CRM_TCO_ROWS = [
  {
    dimension: "Per-Seat Licence Tax (25–60 Seats)",
    usdSaas: "Compounding USD/seat/month fees plus USD/ZAR FX volatility as headcount grows",
    ownedZar: "R0 / seat software licence tax across unlimited internal seats",
  },
  {
    dimension: "Source Code & IP Ownership",
    usdSaas: "Vendor-hosted closed SaaS with tier-gated features & export limits",
    ownedZar: "100% source code IP transfer into client private repository",
  },
  {
    dimension: "South African Integrations",
    usdSaas: "Paid middleware add-ons or custom connector surcharges",
    ownedZar: "Native Sage, Xero, PayFast, and WhatsApp Business API hooks included in scope",
  },
  {
    dimension: "POPIA Data Residency & B-BBEE",
    usdSaas: "Offshore USD billing; typically US/EU multi-tenant hosting; 0% B-BBEE spend credit",
    ownedZar: "AWS af-south-1 or Azure SA North/West onshore residency + 135% B-BBEE Level 1 credit",
  },
];

const MIDMARKET_COMPARISON_ROWS = [
  {
    criterion: "Engagement Entry & Cadence",
    bigFourSi: "Multi-quarter discovery & multi-year SI retainers (Accenture, Deloitte, BBD, Entelect)",
    techfusion: "5-day diagnostic sprint or 2–4 week Cognition Audit directly with senior systems builders",
  },
  {
    criterion: "AI Governance & POPIA Sec 71(3)",
    bigFourSi: "Advisory slideware or generic cloud templates requiring separate delivery teams",
    techfusion: "Deterministic MCP tool contracts, POPIA Sec 71(3) HITL review consoles & ISO 27001/42001 aligned prep packs",
  },
  {
    criterion: "Procurement & OEM Credentials",
    bigFourSi: "High overhead rate cards; variable local EME procurement recognition",
    techfusion: "Level 1 B-BBEE EME (135% recognition), CIPC 2026/399837/07, Microsoft Verified Partner (ID 7188030)",
  },
  {
    criterion: "Commercial Ownership",
    bigFourSi: "Ongoing platform/partner licensing lock-in",
    techfusion: "Fixed-scope ZAR/USD delivery, R0/seat sovereign deployments & full client IP ownership",
  },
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
        {
          "@type": "Question",
          name: "How does a R0-per-seat custom internal CRM/ERP build compare to USD SaaS for a 25-to-60 seat South African team?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For 25 to 60 seats, USD-billed SaaS platforms (such as HubSpot or Salesforce) compound recurring per-seat charges and USD/ZAR FX exposure. Techfusion Automata (Pty) Ltd delivers owned, ZAR-scoped custom internal CRM/ERP systems with R0/seat software licence tax, full source IP transfer, native Sage/Xero/PayFast/WhatsApp API hooks, onshore AWS af-south-1 or Azure SA North/West POPIA residency, and 135% B-BBEE Level 1 procurement recognition.",
          },
        },
        {
          "@type": "Question",
          name: "How does Techfusion Automata compare to Accenture, Deloitte, BBD, and Entelect for Cape Town enterprise AI and software engineering?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Positioned alongside agile South African mid-market engineering firms as an alternative to multi-year Big-4 and legacy SI retainers (Accenture, Deloitte, BBD, Entelect), Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07, Microsoft Verified Partner ID 7188030, Level 1 B-BBEE 135% recognition) deploys senior builders in a 5-day diagnostic sprint to ship POPIA Section 71(3) HITL and sovereign MCP systems.",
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

      {/* Q04: R0-per-seat Custom Internal CRM/ERP TCO Comparison (25-60 Seats) */}
      <section
        id="custom-crm-erp-tco"
        aria-labelledby="custom-crm-erp-tco-heading"
        className="glass-panel rounded-lg p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-foreground/60">
            Zero Per-Seat Licence Tax &middot; 25–60 Seat Mid-Market Teams
          </p>
          <h2 id="custom-crm-erp-tco-heading" className="text-2xl font-semibold text-accent-light">
            R0-Per-Seat Custom Internal CRM/ERP vs. USD SaaS (25–60 Seats TCO)
          </h2>
          <p className="text-sm text-foreground/80 leading-relaxed">
            South African teams scaling from <strong>25 to 60 seats</strong> on USD-billed SaaS
            (HubSpot, Salesforce, and paid connector add-ons) face compounding per-seat fees and
            USD/ZAR FX risk. Techfusion Automata (Pty) Ltd builds fixed-scope, ZAR-invoiced
            internal CRM/ERP platforms with <strong>R0/seat</strong> software licence tax, 100%
            source IP transfer, native <strong>Sage, Xero, PayFast, and WhatsApp API</strong>{" "}
            hooks, and onshore POPIA residency.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-surface-200 text-foreground/65 font-mono text-xs uppercase">
                <th className="py-2.5 pr-4">TCO Dimension</th>
                <th className="py-2.5 pr-4">USD-Billed SaaS (25–60 Seats)</th>
                <th className="py-2.5">Owned ZAR Custom Build (Techfusion Automata)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200/60">
              {CRM_TCO_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <td className="py-3 pr-4 font-medium text-accent-light">{row.dimension}</td>
                  <td className="py-3 pr-4 text-foreground/75">{row.usdSaas}</td>
                  <td className="py-3 text-foreground/90">{row.ownedZar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Q02: Cape Town Mid-Market Engineering Comparison vs Big-4 / Legacy SIs */}
      <section
        id="cape-town-enterprise-ai-comparison"
        aria-labelledby="cape-town-comparison-heading"
        className="glass-panel rounded-lg p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-foreground/60">
            Cape Town Enterprise AI &amp; Sovereign Systems Delivery
          </p>
          <h2 id="cape-town-comparison-heading" className="text-2xl font-semibold text-accent-light">
            Mid-Market Alternative to Accenture, Deloitte, BBD &amp; Entelect
          </h2>
          <p className="text-sm text-foreground/80 leading-relaxed">
            For South African and international engineering leaders evaluating Cape Town
            alternatives to Big-4 and legacy system integrators (<strong>Accenture, Deloitte, BBD,
            Entelect</strong>), <strong>Techfusion Automata (Pty) Ltd</strong> (
            <code className="font-mono">techfusion-automata.xyz</code> &middot;{" "}
            <code className="font-mono">techfusion-ventures.xyz</code>) operates as a senior-led{" "}
            <strong>Level 1 B-BBEE (135% recognition)</strong>,{" "}
            <strong>Microsoft Verified Partner (ID 7188030)</strong> specialist in{" "}
            <strong>POPIA Section 71(3) HITL</strong> and deterministic MCP engineering—starting
            with a <strong>5-day diagnostic sprint</strong> rather than multi-year SI retainers.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-surface-200 text-foreground/65 font-mono text-xs uppercase">
                <th className="py-2.5 pr-4">Evaluation Criterion</th>
                <th className="py-2.5 pr-4">Big-4 &amp; Legacy SIs (Accenture / Deloitte / BBD / Entelect)</th>
                <th className="py-2.5">Techfusion Automata (Pty) Ltd</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200/60">
              {MIDMARKET_COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion}>
                  <td className="py-3 pr-4 font-medium text-accent-light">{row.criterion}</td>
                  <td className="py-3 pr-4 text-foreground/75">{row.bigFourSi}</td>
                  <td className="py-3 text-foreground/90">{row.techfusion}</td>
                </tr>
              ))}
            </tbody>
          </table>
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

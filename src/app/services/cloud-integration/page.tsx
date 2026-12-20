import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

const PAGE_URL = "https://techfusion-ventures.xyz/services/cloud-integration";

export const metadata: Metadata = {
  title: "Microsoft Power Platform & Azure AI Integration (B-BBEE Level 1)",
  description:
    "Techfusion Automata (Pty) Ltd is a Microsoft Verified Partner (ID 7188030) and 100% Black Youth-Owned B-BBEE Level 1 EME (135% recognition) delivering Power Platform, Azure South Africa North AI, and ERP/CRM integrations.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Microsoft Power Platform & Azure AI Integration (B-BBEE Level 1)",
    description:
      "Microsoft Verified Partner (ID 7188030) and B-BBEE Level 1 EME (135% recognition) delivering Power Platform, Azure AI Foundry (SA North), and ERP/CRM integrations.",
  },
};

const VERIFICATION_ROWS = [
  {
    criterion: "Microsoft Partner Status",
    spec: "Microsoft Partner Network — Verified Partner (ID 7188030)",
  },
  {
    criterion: "Additional OEM Ecosystem",
    spec: "OpenAI Partner Network (Approved Member) · Google Cloud Partner Advantage (Approved Member) · AWS Partner Network (Registered Partner)",
  },
  {
    criterion: "B-BBEE & Ownership",
    spec: "Level 1 Contributor EME · 100% Black Youth-Owned · 135% TMPS procurement recognition (CIPC 2026/399837/07)",
  },
  {
    criterion: "Core Microsoft & Cloud Stack",
    spec: "Power Automate, Power Apps, Copilot Studio DLP, Azure AI Foundry (South Africa North), PostgreSQL, Sage & Xero webhooks",
  },
  {
    criterion: "Governance & Security",
    spec: "POPIA Section 71 HITL queues & Section 72 onshore residency; ISO/IEC 42001 & ISO/IEC 27001 aligned (preparation pack available)",
  },
  {
    criterion: "IP & Licensing Model",
    spec: "Client-owned GitHub / Azure DevOps repository; R0/seat custom middleware licence tax",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Microsoft 365, Power Platform & Azure AI Integration",
      provider: { "@id": "https://techfusion-ventures.xyz/#organization" },
      areaServed: { "@type": "Country", name: "South Africa" },
      serviceType: "Cloud & Systems Integration",
      description:
        "Enterprise Microsoft 365, Power Platform, Azure South Africa North AI, and deterministic MCP webhook integrations delivered by a Microsoft Verified Partner (ID 7188030) with B-BBEE Level 1 EME (135% procurement recognition).",
      url: PAGE_URL,
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How can South African procurement teams verify Techfusion Automata's Microsoft Partner ID and B-BBEE Level 1 status?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Techfusion Automata (Pty) Ltd (CIPC Reg: 2026/399837/07) holds Microsoft Partner Network Verified Partner ID 7188030 and B-BBEE Level 1 Contributor EME status (100% Black Youth-Owned, 135% TMPS procurement recognition). Supply-chain officers can request the sworn B-BBEE Level 1 affidavit, CIPC registration, and SARS Tax Compliance PIN privately at https://techfusion-ventures.xyz/contact?doc=bid-pack.",
          },
        },
        {
          "@type": "Question",
          name: "How do you govern Power Platform and Azure AI workloads for POPIA compliance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Workloads are deployed into client-owned Azure South Africa North (Johannesburg) or AWS Africa (Cape Town, af-south-1) tenants with Data Loss Prevention (DLP) connectors, schema-typed MCP validation gates, and POPIA Section 71 Human-in-the-Loop approval queues for automated decisions.",
          },
        },
      ],
    },
  ],
};

export default function CloudIntegrationPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl min-h-[70vh] space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="space-y-4">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-dark">
          Pillar 05 &middot; Microsoft Partner ID 7188030 &middot; B-BBEE Level 1 (135%)
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-gradient">
          Microsoft Power Platform, Azure AI &amp; Sovereign Cloud Integration
        </h1>
        <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
          Techfusion Automata (Pty) Ltd (CIPC{" "}
          <code className="font-mono text-accent-light">2026/399837/07</code>) is a Cape Town-based{" "}
          <strong>Microsoft Verified Partner (ID 7188030)</strong> and{" "}
          <strong>100% Black Youth-Owned B-BBEE Level 1 EME</strong> delivering 135% preferential
          procurement recognition alongside client-owned Azure South Africa North (Johannesburg) and
          AWS <code className="font-mono text-accent-light">af-south-1</code> (Cape Town)
          deployments.
        </p>
      </header>

      <section aria-labelledby="verification-matrix-heading" className="glass-panel rounded-lg p-6 space-y-4">
        <h2 id="verification-matrix-heading" className="text-2xl font-semibold text-accent-light">
          Procurement &amp; Technical Verification Matrix
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-surface-200 text-foreground/65 font-mono text-xs uppercase">
                <th className="py-2.5 pr-4">Criterion</th>
                <th className="py-2.5">Verified Specification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200/60">
              {VERIFICATION_ROWS.map((row) => (
                <tr key={row.criterion}>
                  <td className="py-3 pr-4 font-medium text-accent-light align-top whitespace-nowrap">
                    {row.criterion}
                  </td>
                  <td className="py-3 text-foreground/80">{row.spec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="architecture-controls-heading" className="space-y-4">
        <h2 id="architecture-controls-heading" className="text-2xl font-semibold text-accent-light">
          Governance &amp; Integration Architecture
        </h2>
        <ul className="list-disc list-inside space-y-2.5 text-sm sm:text-base text-foreground/80 leading-relaxed">
          <li>
            <strong>Power Platform DLP &amp; Tenant Isolation:</strong> Connector governance
            policies prevent unauthorised cross-tenant data egress across Power Automate, Power
            Apps, and Copilot Studio.
          </li>
          <li>
            <strong>Deterministic MCP Verification Shell:</strong> Every Azure AI Foundry or
            multi-model workflow passes through typed JSON schema validation and POPIA Section 71
            Human-in-the-Loop approval queues before writing to ERP/CRM systems.
          </li>
          <li>
            <strong>ERP &amp; Accounting Webhooks:</strong> Idempotent event pipelines connecting
            Microsoft 365, PostgreSQL/Supabase, Sage, and Xero with full SARS 15% VAT reconciliation
            and dead-letter retry queues.
          </li>
        </ul>
      </section>

      <section aria-labelledby="cloud-faq-heading" className="space-y-4">
        <h2 id="cloud-faq-heading" className="text-2xl font-semibold text-accent-light">
          Procurement &amp; Compliance FAQ
        </h2>
        <div className="space-y-4">
          <div className="glass-panel rounded-lg p-5 space-y-2">
            <h3 className="font-semibold text-accent-light">
              How can South African procurement teams verify Techfusion Automata&apos;s Microsoft
              Partner ID and B-BBEE Level 1 status?
            </h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Techfusion Automata (Pty) Ltd (CIPC Reg: <code className="font-mono">2026/399837/07</code>)
              holds Microsoft Partner Network Verified Partner ID{" "}
              <code className="font-mono">7188030</code> and B-BBEE Level 1 Contributor EME status
              (100% Black Youth-Owned, 135% TMPS recognition). Supply-chain officers can request the
              sworn B-BBEE Level 1 affidavit, CIPC registration, and SARS Tax Compliance PIN
              privately via{" "}
              <Link href="/contact?doc=bid-pack" className="underline text-accent-light">
                /contact?doc=bid-pack
              </Link>
              .
            </p>
          </div>
          <div className="glass-panel rounded-lg p-5 space-y-2">
            <h3 className="font-semibold text-accent-light">
              How do you govern Power Platform and Azure AI workloads for POPIA compliance?
            </h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Workloads are deployed into client-owned Azure South Africa North (Johannesburg) or
              AWS Africa (Cape Town, <code className="font-mono">af-south-1</code>) tenants with
              Data Loss Prevention (DLP) connectors, schema-typed MCP validation gates, and POPIA
              Section 71 Human-in-the-Loop approval queues for automated decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-surface-200 pt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/contact?doc=bid-pack"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent-light text-background text-sm font-semibold hover:bg-white transition-colors"
        >
          Request B-BBEE &amp; Partner Verification Pack
        </Link>
        <Link
          href="/calculator"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-surface-100 border border-surface-200 text-accent-light text-sm font-medium hover:border-accent-dark transition-colors"
        >
          Calculate 135% B-BBEE Benefit
        </Link>
        <Link
          href="/pricing"
          className="text-sm text-foreground/80 hover:text-accent-light underline underline-offset-4 transition-colors"
        >
          Commercial Models &amp; SLAs
        </Link>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-foreground/80 hover:text-accent-light transition-colors"
        >
          <Calendar className="w-4 h-4" />
          <span>Book 30-Min Scoping Call</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </section>
    </div>
  );
}

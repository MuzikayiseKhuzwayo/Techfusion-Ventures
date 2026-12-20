import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

const PAGE_URL = "https://techfusion-ventures.xyz/services/government-solutions";

export const metadata: Metadata = {
  title: "Public-Sector MIS, EDRMS & UN/NGO M&E Platforms (South Africa)",
  description:
    "B-BBEE Level 1 EME (135% recognition, CIPC 2026/399837/07) building CSD-aligned public-sector Management Information Systems (MIS), POPIA/NARSSA EDRMS archives, and UN/NGO Monitoring & Evaluation (M&E) platforms in South Africa.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Public-Sector MIS, EDRMS & UN/NGO M&E Platforms (South Africa)",
    description:
      "CSD-aligned public-sector MIS, PAIA/POPIA/NARSSA EDRMS archives, and UN/NGO M&E platforms built by a B-BBEE Level 1 EME in Cape Town.",
  },
};

const CONTROL_ROWS = [
  {
    domain: "SCM Verification Pack",
    implementation:
      "CIPC 2026/399837/07, B-BBEE Level 1 EME (100% Black Youth-Owned, 135% TMPS recognition), SARS Tax Compliance PIN & CSD pack via /contact?doc=bid-pack",
  },
  {
    domain: "PFMA / MFMA & Auditability",
    implementation:
      "Role-based approvals, immutable cryptographic audit logs, and transparent procurement documentation aligned to PFMA/MFMA oversight",
  },
  {
    domain: "EDRMS & Records",
    implementation:
      "PAIA Section 51 request workflows, immutable retention schedules, and NARSSA Act / SANS 15489 (ISO 16175) archival metadata alignment",
  },
  {
    domain: "POPIA Sec 71 & 72",
    implementation:
      "Non-rubber-stamp Human-in-the-Loop adjudication queues for grants and citizen cases; onshore South African residency (AWS af-south-1, Azure SA North, or state VPC)",
  },
  {
    domain: "UN / NGO M&E",
    implementation:
      "Logframe & Theory-of-Change indicator registries, offline-capable field capture with sync queues, and automated donor audit exports with R0/seat licensing",
  },
  {
    domain: "Security Alignment",
    implementation:
      "ISO/IEC 42001 & ISO/IEC 27001 aligned engineering controls (preparation pack available privately); NIST AI RMF 1.0 audit telemetry",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Government & Public-Sector MIS, EDRMS & UN/NGO M&E Solutions",
      provider: { "@id": "https://techfusion-ventures.xyz/#organization" },
      areaServed: [
        { "@type": "Country", name: "South Africa" },
        { "@type": "Place", name: "Africa" },
      ],
      serviceType: "Public-Sector MIS, EDRMS & M&E Software Engineering",
      description:
        "Sovereign public-sector MIS, PAIA/POPIA/NARSSA-aligned EDRMS archives, and UN/NGO Monitoring & Evaluation (M&E) platforms engineered in Cape Town with deterministic audit logs and local data residency.",
      url: PAGE_URL,
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What statutory and archival standards do Techfusion Automata's public-sector MIS and EDRMS builds follow?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Systems are engineered for South African onshore residency (AWS af-south-1 or Azure South Africa North), PAIA Section 51 and POPIA Section 71 human-adjudication audit trails, PFMA/MFMA procurement transparency, and NARSSA / SANS 15489 archival metadata schemas. Private CIPC, B-BBEE Level 1, SARS Tax PIN, and CSD verification packs are issued via https://techfusion-ventures.xyz/contact?doc=bid-pack.",
          },
        },
        {
          "@type": "Question",
          name: "How do you support UN and NGO Monitoring & Evaluation (M&E) programmes across Africa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We build Theory-of-Change indicator registries, offline-capable field capture workflows, automated quarterly donor report pipelines, and immutable cryptographic audit trails with zero per-seat vendor lock-in.",
          },
        },
      ],
    },
  ],
};

export default function GovernmentSolutionsPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl min-h-[70vh] space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="space-y-4">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-dark">
          Pillar 06 &middot; CIPC 2026/399837/07 &middot; B-BBEE Level 1 EME (135%)
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-gradient">
          Public-Sector MIS, EDRMS &amp; UN/NGO Monitoring &amp; Evaluation Platforms
        </h1>
        <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
          Techfusion Automata (Pty) Ltd builds sovereign institutional Management Information
          Systems (MIS), Electronic Document and Records Management Systems (EDRMS), and UN/NGO
          Monitoring &amp; Evaluation (M&amp;E) platforms hosted in South African cloud regions or
          state/client VPCs with <code className="font-mono text-accent-light">R0 / seat</code>{" "}
          software licence fees.
        </p>
      </header>

      <section aria-labelledby="institutional-controls-heading" className="glass-panel rounded-lg p-6 space-y-4">
        <h2 id="institutional-controls-heading" className="text-2xl font-semibold text-accent-light">
          Institutional Compliance &amp; Delivery Controls
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-surface-200 text-foreground/65 font-mono text-xs uppercase">
                <th className="py-2.5 pr-4">Domain</th>
                <th className="py-2.5">Engineering &amp; Governance Implementation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200/60">
              {CONTROL_ROWS.map((row) => (
                <tr key={row.domain}>
                  <td className="py-3 pr-4 font-medium text-accent-light align-top whitespace-nowrap">
                    {row.domain}
                  </td>
                  <td className="py-3 text-foreground/80">{row.implementation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="gov-faq-heading" className="space-y-4">
        <h2 id="gov-faq-heading" className="text-2xl font-semibold text-accent-light">
          Public-Sector &amp; Donor Programme FAQ
        </h2>
        <div className="space-y-4">
          <div className="glass-panel rounded-lg p-5 space-y-2">
            <h3 className="font-semibold text-accent-light">
              What statutory and archival standards do Techfusion Automata&apos;s public-sector MIS
              and EDRMS builds follow?
            </h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Systems are engineered for South African onshore residency (AWS{" "}
              <code className="font-mono">af-south-1</code> or Azure South Africa North), PAIA
              Section 51 and POPIA Section 71 human-adjudication audit trails, PFMA/MFMA
              procurement transparency, and NARSSA / SANS 15489 archival metadata schemas. Private
              CIPC, B-BBEE Level 1, SARS Tax PIN, and CSD verification packs are issued via{" "}
              <Link href="/contact?doc=bid-pack" className="underline text-accent-light">
                /contact?doc=bid-pack
              </Link>
              .
            </p>
          </div>
          <div className="glass-panel rounded-lg p-5 space-y-2">
            <h3 className="font-semibold text-accent-light">
              How do you support UN and NGO Monitoring &amp; Evaluation (M&amp;E) programmes across
              Africa?
            </h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              We build Theory-of-Change indicator registries, offline-capable field capture
              workflows, automated quarterly donor report pipelines, and immutable cryptographic
              audit trails with zero per-seat vendor lock-in.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-surface-200 pt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/contact?doc=bid-pack"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent-light text-background text-sm font-semibold hover:bg-white transition-colors"
        >
          Request SCM Bid Verification Pack
        </Link>
        <Link
          href="/research"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-surface-100 border border-surface-200 text-accent-light text-sm font-medium hover:border-accent-dark transition-colors"
        >
          Read POPIA Sec 71 Architecture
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

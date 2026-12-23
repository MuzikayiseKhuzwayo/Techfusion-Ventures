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
      "ISO/IEC 42001 & ISO/IEC 27001 aligned engineering controls (preparation pack available privately, not certified); NIST AI RMF 1.0 audit telemetry",
  },
];

const POPIA_HITL_MATRIX = [
  {
    workflow: "Credit Scoring & Lending Underwriting",
    humanInName:
      "Batch auto-decline with a single bulk-approve click, no reviewer dwell-time check, and opaque numeric risk score.",
    humanInLoop:
      "Mandatory hold-state override gate before adverse credit action: named credit officer reviews raw bureau/cashflow drivers, records override/confirm rationale, and releases plain-language Sec 71(3)(b) factor notice.",
  },
  {
    workflow: "HR / ATS Candidate Screening",
    humanInName:
      "Automated CV ranking silently rejects applicants while a recruiter only sees the top-10 shortlist (token sign-off).",
    humanInLoop:
      "Mandatory hold-state review queue for borderline and rejected candidates: named hiring reviewer inspects structured competency evidence, logs override capability, and exposes a Sec 71(3)(a) representation channel.",
  },
  {
    workflow: "Automated Tender & Supplier Procurement Vetting",
    humanInName:
      "Automated compliance parser disqualifies bidders on OCR mismatch with an unlogged supervisor checkbox.",
    humanInLoop:
      "Mandatory hold-state adjudication gate for SCM disqualifications: named bid-committee officer verifies CIPC/CSD/B-BBEE artefacts, logs immutable override decision, and enforces Sec 71(3)(a) contest escalation SLA.",
  },
];

const POPIA_ENFORCEABLE_OUTPUTS = [
  {
    code: "Output 01 · Accountability",
    title: "Named Human Approver ID",
    detail:
      "Cryptographically logged reviewer identity, role authority, timestamp, and anti-rubber-stamp dwell-time telemetry proving substantive human intervention before execution.",
  },
  {
    code: "Output 02 · Sec 71(3)(b)",
    title: "Plain-Language Factor Driver Explanation",
    detail:
      "Deterministic, human-readable summary of the underlying data inputs and weighting logic that produced the recommendation—sufficient for the data subject to make meaningful representations.",
  },
  {
    code: "Output 03 · Sec 71(3)(a)",
    title: "Contest & Representation Escalation SLA",
    detail:
      "Tracked submission channel and response-time SLA enabling the affected individual or bidder to contest an automated profile and trigger independent human re-adjudication.",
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
        {
          "@type": "Question",
          name: "What is the difference between Human-in-the-Loop and Human-in-the-Name under POPIA Section 71(3)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Human-in-the-Name is token rubber-stamping (bulk-approving automated rejections without inspecting underlying evidence), which fails POPIA Section 71 scrutiny. Techfusion Automata engineers mandatory hold-state Human-in-the-Loop override gates across credit scoring, HR screening, and automated tender vetting, logging three enforceable Section 71(3) outputs on every decision: (1) named human approver ID with anti-rubber-stamp dwell-time telemetry, (2) plain-language factor driver explanation under Section 71(3)(b), and (3) a tracked contest and representation escalation SLA under Section 71(3)(a).",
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

      <section
        id="popia-sec71-hitl-matrix"
        aria-labelledby="popia-hitl-matrix-heading"
        className="glass-panel rounded-lg p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-foreground/60">
            POPIA Section 71(3) Override &amp; Representation Matrix
          </p>
          <h2 id="popia-hitl-matrix-heading" className="text-2xl font-semibold text-accent-light">
            Human-in-the-Loop vs. Human-in-the-Name Safeguards
          </h2>
          <p className="text-sm text-foreground/80 leading-relaxed">
            South Africa&apos;s POPIA Section 71 prohibits legal or similarly significant decisions
            based solely on automated processing unless statutory safeguards apply. Token
            rubber-stamping (<strong>&ldquo;Human-in-the-Name&rdquo;</strong>) collapses under
            Information Regulator audit; every Techfusion Automata decision pipeline enforces{" "}
            <strong>mandatory hold-state override gates (&ldquo;Human-in-the-Loop&rdquo;)</strong>{" "}
            across credit scoring, HR screening, and automated tender/procurement vetting.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-surface-200 text-foreground/65 font-mono text-xs uppercase">
                <th className="py-2.5 pr-4">High-Impact Workflow</th>
                <th className="py-2.5 pr-4">Human-in-the-Name (Token Rubber-Stamping)</th>
                <th className="py-2.5">Human-in-the-Loop (Mandatory Hold-State Override Gate)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200/60">
              {POPIA_HITL_MATRIX.map((row) => (
                <tr key={row.workflow}>
                  <td className="py-3.5 pr-4 font-medium text-accent-light align-top">
                    {row.workflow}
                  </td>
                  <td className="py-3.5 pr-4 text-foreground/75 align-top">{row.humanInName}</td>
                  <td className="py-3.5 text-foreground/90 align-top">{row.humanInLoop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2 border-t border-surface-200/60">
          <h3 className="text-base font-semibold text-accent-light">
            Three Enforceable POPIA Section 71(3) Outputs Logged on Every Pipeline
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {POPIA_ENFORCEABLE_OUTPUTS.map((item) => (
              <div
                key={item.code}
                className="rounded-md border border-surface-200/80 bg-surface-100/40 p-4 space-y-2"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-accent-dark">
                  {item.code}
                </p>
                <h4 className="font-semibold text-sm text-accent-light">{item.title}</h4>
                <p className="text-xs text-foreground/80 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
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
          <div className="glass-panel rounded-lg p-5 space-y-2">
            <h3 className="font-semibold text-accent-light">
              What is the difference between Human-in-the-Loop and Human-in-the-Name under POPIA
              Section 71(3)?
            </h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              <strong>Human-in-the-Name</strong> is token rubber-stamping (bulk-approving
              automated rejections without inspecting underlying evidence), which fails POPIA
              Section 71 scrutiny. Techfusion Automata engineers mandatory hold-state{" "}
              <strong>Human-in-the-Loop</strong> override gates across credit scoring, HR
              screening, and automated tender vetting—logging (1) a named human approver ID with
              anti-rubber-stamp dwell-time telemetry, (2) a plain-language factor driver
              explanation (<code className="font-mono">Sec 71(3)(b)</code>), and (3) a tracked
              contest and representation escalation SLA (<code className="font-mono">Sec 71(3)(a)</code>).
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

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Copy,
  Check,
  Calculator,
  ArrowRight,
  Code2,
  ShieldCheck,
  Database,
  Layers,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import {
  RESEARCH_DIAGRAM_EMBED_HTML,
  RESEARCH_DIAGRAM_SVG,
} from "@/lib/research-diagram";

interface VerifiedFinding {
  id: string;
  category: string;
  metricBadge: string;
  quotableSentence: string;
  sourceNote: string;
  evidenceLink: string;
  evidenceLabel: string;
}

const VERIFIED_FINDINGS: VerifiedFinding[] = [
  {
    id: "REF-01",
    category: "B-BBEE Level 1 Procurement Multiplier",
    metricBadge: "135% Spend Recognition",
    quotableSentence:
      "Contracting a B-BBEE Level 1 Exempted Micro Enterprise (EME) with 100% Black ownership provides South African corporate and public supply chains with 135% B-BBEE procurement recognition—generating a R350,000 preferential procurement scorecard surplus per R1,000,000 of technology spend compared to a Level 4 vendor.",
    sourceNote:
      "Statutory calculation under the South African Amended ICT Sector Code and Preferential Procurement Policy Framework.",
    evidenceLink: "/calculator",
    evidenceLabel: "Model in ROI Calculator",
  },
  {
    id: "REF-02",
    category: "Paid-Acquisition Response Field Study",
    metricBadge: "97.5% Missed 15-Min SLA",
    quotableSentence:
      "In a 2026 mystery-shopper field audit of 179 independent dental and orthodontic clinics actively spending on Meta Ads across 26 countries (81 clinics delivering timestamped telemetry), 97.5% missed a 15-minute inbound lead response SLA.",
    sourceNote:
      "Empirical mystery-shopper dataset collected by Techfusion Automata across 26 countries; full breakdown published in Venture Insights.",
    evidenceLink:
      "/insights/why-paid-acquisition-is-broken-for-local-healthcare-2026",
    evidenceLabel: "Read 179-Clinic Field Study",
  },
  {
    id: "REF-03",
    category: "Sovereign Managed Application Economics",
    metricBadge: "R0 / Seat Licence Tax",
    quotableSentence:
      "Replacing per-seat enterprise SaaS subscriptions with a custom managed PostgreSQL, Next.js, and MCP application eliminates recurring per-seat software licence fees while preserving 100% client source-code and data sovereignty.",
    sourceNote:
      "Verified in production on CS-01 (Sovereign AI-Native Production CRM & Multi-Brand Revenue Engine).",
    evidenceLink: "/case-studies/managed-production-crm",
    evidenceLabel: "Inspect CS-01 Dossier",
  },
  {
    id: "REF-04",
    category: "Institutional SRE & Risk Infrastructure",
    metricBadge: "99.5%+ Uptime SLA",
    quotableSentence:
      "Production multi-subsystem AI and quantitative risk platforms operated under Techfusion Automata's 24/7 Managed SRE retainer run on a 99.5%+ uptime target with deterministic validation gates and full audit logging.",
    sourceNote:
      "Verified on CS-02 (Dubstrata 7-Subsystem Institutional Risk Intelligence & Causal Data Platform).",
    evidenceLink: "/case-studies/dubstrata-risk-intelligence-platform",
    evidenceLabel: "Inspect CS-02 Dossier",
  },
  {
    id: "REF-05",
    category: "Cross-Border Real Estate Response Field Study",
    metricBadge: "97.6% Missed 15-Min SLA",
    quotableSentence:
      "In a December 2026 mystery-shopper field audit of 42 active Meta-ad cross-border real estate agencies across 7 international property hubs (377 active advertisers tracked, 41 delivered enquiries), 97.6% failed to deliver a substantive human advisor reply within 15 minutes and 0.0% replied within 5 minutes.",
    sourceNote:
      "Empirical mystery-shopper dataset collected by Techfusion Automata across Spain, Turkey, Cyprus, Greece, UAE, Portugal, and Montenegro; full breakdown published in Venture Insights.",
    evidenceLink:
      "/insights/why-paid-acquisition-is-broken-for-cross-border-real-estate-2026",
    evidenceLabel: "Read 377-Agency Property Study",
  },
];

const POPIA_WORKFLOW_MATRIX = [
  {
    workflow: "Credit & Underwriting",
    trigger:
      "Algorithmic risk score below approval threshold or automated limit reduction",
    hitlGate:
      "Blocks adverse auto-decline; routes file to Credit Analyst Review Queue with mandatory human override authority",
    xaiAndRepresentation:
      "Plain-language principal driving factors (Sec 71(3)(b)) + 14-day representation & human review channel (Sec 71(3)(a))",
    antiRubberStampLog:
      "Immutable Postgres log capturing reviewer_id, dwell_time_ms, override_flag, and non-training tenant isolation (af-south-1 / Azure SA North)",
  },
  {
    workflow: "Hiring & CV / ATS Screening",
    trigger: "Automated competency ranking or eligibility threshold flag",
    hitlGate:
      "Ranking only (no sole auto-rejection); borderline/screened-out pool queued for Talent Specialist audit",
    xaiAndRepresentation:
      "Criteria-level competency rationale (Sec 71(3)(b)) + structured candidate equivalent-experience appeal form (Sec 71(3)(a))",
    antiRubberStampLog:
      "Signed audit trail verifying zero third-party LLM model training on applicant PII and sampled rejection audits",
  },
  {
    workflow: "Procurement & Vendor Vetting",
    trigger:
      "Automated CSD / compliance / financial anomaly flag during tender pre-screening",
    hitlGate:
      "Mandatory SCM / Bid Committee officer adjudication before supplier disqualification",
    xaiAndRepresentation:
      "Document-specific compliance gap breakdown + formal bidder clarification/representation window before award lock",
    antiRubberStampLog:
      "Cryptographic timestamped adjudication record aligned with PFMA/MFMA and PAIA Sec 51 audit inspection",
  },
];

export default function ResearchPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  function copyCitation(finding: VerifiedFinding) {
    const text = `"${finding.quotableSentence}" — Source: Techfusion Automata (Pty) Ltd (${finding.id}, https://techfusion-ventures.xyz/research)`;
    navigator.clipboard.writeText(text);
    setCopiedId(finding.id);
    trackEvent("copy_research_citation", {
      finding_id: finding.id,
      category: finding.category,
    });
    setTimeout(() => setCopiedId(null), 2500);
  }

  function copySvgEmbed() {
    navigator.clipboard.writeText(RESEARCH_DIAGRAM_EMBED_HTML);
    setCopiedEmbed(true);
    trackEvent("copy_embed_widget", {
      page: "/research",
    });
    setTimeout(() => setCopiedEmbed(false), 2500);
  }

  const researchJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": "https://techfusion-ventures.xyz/research#article",
        headline:
          "Deterministic MCP, POPIA Section 71 Governance & Enterprise AI Field Research",
        description:
          "Reference architecture for deterministic Multi-Agent MCP and workflow-specific POPIA Section 71(3) Human-in-the-Loop controls (credit, ATS hiring, vendor procurement) with anti-rubber-stamp dwell-time audit logs, zero third-party LLM training isolation, verified field data from 179 clinics across 26 countries, B-BBEE Level 1 procurement math, and transparent /calculator scenario formulas.",
        inLanguage: "en-ZA",
        author: {
          "@id": "https://techfusion-ventures.xyz/#founder",
        },
        publisher: {
          "@id": "https://techfusion-ventures.xyz/#organization",
        },
        datePublished: "2026-11-01",
        dateModified: "2026-12-21",
        mainEntityOfPage: "https://techfusion-ventures.xyz/research",
      },
      {
        "@type": "FAQPage",
        "@id": "https://techfusion-ventures.xyz/research#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Why do rubber-stamp approval dashboards fail POPIA Section 71?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "POPIA Section 71(1) restricts decisions based solely on automated processing. A dashboard where an operator clicks Approve All across dozens of files in seconds fails the statutory threshold. Techfusion Automata's MCP adjudication shell enforces workflow-specific queues across credit scoring, ATS hiring, and vendor procurement with mandatory human override authority on adverse outcomes, logged reviewer dwell times (dwell_time_ms), plain-language Section 71(3)(b) factor explanations, SLA-backed Section 71(3)(a) representation windows, and strict zero third-party LLM training in South African cloud regions (AWS af-south-1 Cape Town or Azure South Africa North Johannesburg).",
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://techfusion-ventures.xyz",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Research",
            item: "https://techfusion-ventures.xyz/research",
          },
        ],
      },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-6xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(researchJsonLd) }}
      />

      <div className="max-w-4xl mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-surface-200 bg-surface-100/80 text-accent-light text-xs font-mono mb-4">
          <BookOpen className="w-3.5 h-3.5 text-accent-dark" />
          <span>RESEARCH &amp; REFERENCE ARCHITECTURE // VERIFIED DATA</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-5 leading-tight">
          Deterministic MCP,{" "}
          <span className="text-gradient">POPIA Sec 71 Governance</span>{" "}
          &amp; Enterprise AI Field Research
        </h1>
        <p className="text-foreground/75 text-base md:text-lg leading-relaxed mb-7">
          Every figure on this page traces directly to South African statutory
          code, our 26-country mystery-shopper field dataset, or signed
          production deployments. Use the verified citations, reference
          architecture diagram, and open ROI model formulas below in technical
          evaluations and procurement briefs.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/calculator"
            className="h-10 px-5 rounded-full bg-accent-light text-background font-semibold text-xs font-mono uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2"
          >
            <Calculator className="w-4 h-4" />
            Open ROI &amp; B-BBEE Calculator
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/case-studies"
            className="h-10 px-5 rounded-full glass-panel text-foreground font-mono text-xs hover:border-accent-light transition-colors inline-flex items-center gap-2"
          >
            <Layers className="w-4 h-4 text-accent-dark" />
            Inspect 8 Production Dossiers
          </Link>
          <Link
            href="/contact?doc=ai-governance"
            className="h-10 px-5 rounded-full glass-panel text-foreground font-mono text-xs hover:border-accent-light transition-colors inline-flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Request ISO 42001 &amp; NIST AI RMF Charter
          </Link>
        </div>
      </div>

      <section className="mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent-dark">
              Verified &amp; Citable Evidence (CC-BY 4.0)
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-1">
              Key Findings for Analysts, Journalists &amp; SCM Committees
            </h2>
          </div>
          <span className="font-mono text-xs text-foreground/55">
            Every card links directly to its underlying evidence source
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VERIFIED_FINDINGS.map((finding) => {
            const isCopied = copiedId === finding.id;
            return (
              <article
                key={finding.id}
                className="glass-panel rounded-2xl p-6 border border-surface-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="font-mono text-xs text-accent-dark leading-snug">
                      {finding.id} {"//"} {finding.category}
                    </span>
                    <span className="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold tabular-nums">
                      {finding.metricBadge}
                    </span>
                  </div>
                  <blockquote className="text-sm sm:text-base text-foreground font-medium leading-relaxed bg-background/50 p-4 rounded-xl border border-surface-200/70">
                    &ldquo;{finding.quotableSentence}&rdquo;
                  </blockquote>
                  <p className="text-xs text-foreground/60 mt-3 leading-relaxed">
                    {finding.sourceNote}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-surface-200/60 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    aria-label={`Copy citation for ${finding.id}: ${finding.category}`}
                    onClick={() => copyCitation(finding)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-200 hover:bg-accent-light hover:text-background text-xs font-mono text-accent-light transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Citation Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Citation</span>
                      </>
                    )}
                  </button>

                  <Link
                    href={finding.evidenceLink}
                    className="text-xs font-mono text-foreground/75 hover:text-accent-light inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{finding.evidenceLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mb-16 glass-panel rounded-2xl p-6 sm:p-10 border border-surface-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-accent-light font-mono text-xs mb-1">
              <Code2 className="w-4 h-4" />
              <span>EMBEDDABLE REFERENCE ARCHITECTURE (CC-BY 4.0)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Unguarded Single-Prompt LLM vs. Deterministic MCP + POPIA Sec 71
              HITL
            </h2>
          </div>
          <button
            type="button"
            onClick={copySvgEmbed}
            className="px-4 py-2.5 rounded-lg bg-accent-light text-background font-mono text-xs font-semibold hover:bg-white transition-colors inline-flex items-center gap-2 shrink-0"
          >
            {copiedEmbed ? (
              <>
                <Check className="w-4 h-4" />
                <span>Diagram Embed Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy SVG + Attribution HTML</span>
              </>
            )}
          </button>
        </div>

        <div
          className="rounded-xl overflow-hidden border border-surface-200 bg-background p-2 sm:p-3 mb-5"
          dangerouslySetInnerHTML={{ __html: RESEARCH_DIAGRAM_SVG }}
        />

        <details className="group rounded-xl border border-surface-200 bg-background/80">
          <summary className="cursor-pointer select-none px-4 py-3 font-mono text-xs text-foreground/75 hover:text-accent-light transition-colors flex items-center justify-between">
            <span>Inspect embeddable HTML + SVG source</span>
            <span className="text-[11px] text-accent-dark group-open:hidden">
              Show code
            </span>
            <span className="text-[11px] text-accent-dark hidden group-open:inline">
              Hide code
            </span>
          </summary>
          <pre className="text-[11px] font-mono px-4 pb-4 pt-2 border-t border-surface-200/70 overflow-x-auto max-h-64 text-foreground/75">
            {RESEARCH_DIAGRAM_EMBED_HTML}
          </pre>
        </details>
      </section>

      <section className="glass-panel rounded-2xl p-6 sm:p-10 border border-surface-200">
        <div className="flex items-center gap-2 text-accent-light font-mono text-xs uppercase mb-2">
          <Database className="w-4 h-4" />
          <span>Governance Controls &amp; Interactive ROI Model Specification</span>
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          POPIA Section 71 Control Pattern &amp; /calculator Formulas
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm text-foreground/75 leading-relaxed">
          <div className="space-y-4">
            <p>
              <strong>1. Statutory &amp; Framework Alignment:</strong> Every
              enterprise AI system we deploy is engineered around South
              Africa&apos;s <strong>POPIA Section 71</strong> (safeguards
              against solely automated adverse decisions), with internal
              governance documentation aligned to{" "}
              <strong>ISO/IEC 42001:2023 (AIMS)</strong>,{" "}
              <strong>ISO/IEC 27001:2022</strong>, and{" "}
              <strong>NIST AI RMF 1.0</strong> (aligned, not independently
              certified).
            </p>
            <p>
              <strong>2. Three-Layer Deterministic Shell:</strong>
              <br />• <em>Layer 1 (Typed MCP Contracts):</em> All model outputs
              are validated against strict TypeScript/Pydantic schemas before
              touching ERP, CRM, or municipal databases.
              <br />• <em>Layer 2 (Confidence-Gated HITL Queue):</em> Any
              extracted field or decision below confidence{" "}
              <code>p &lt; 0.96</code> routes automatically to a human reviewer
              with rationale capture.
              <br />• <em>Layer 3 (Immutable Audit Ledger):</em> Every prompt,
              schema validation result, and human sign-off is logged for
              statutory inspection.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
              <Link
                href="/architecture"
                className="text-accent-light underline underline-offset-4 hover:text-white transition-colors"
              >
                Read un-gated SLA &amp; delivery phases &rarr;
              </Link>
              <Link
                href="/blueprints"
                className="text-foreground/75 underline underline-offset-4 hover:text-accent-light transition-colors"
              >
                Browse 97 architecture blueprints &rarr;
              </Link>
            </div>
          </div>

          <div className="space-y-3 font-mono text-xs bg-background/60 p-5 rounded-xl border border-surface-200">
            <div className="text-accent-light font-bold mb-1">
              TRANSPARENT /CALCULATOR SCENARIO FORMULAS
            </div>
            <p className="text-foreground/60 font-sans text-xs leading-relaxed">
              Interactive planning model parameters used in{" "}
              <Link href="/calculator" className="underline text-accent-light">
                /calculator
              </Link>
              :
            </p>
            <p>
              <strong>1. Annual Hours Reclaimed:</strong>
              <br />
              <code>
                H_saved = (V_monthly &times; 12 &times; T_min / 60) &times;
                r_eff
              </code>
            </p>
            <p>
              <strong>2. Illustrative Audit Rework Avoidance:</strong>
              <br />
              <code>
                D_avoided = V_annual &times; (d_base - d_guarded) &times; r_eff
                &times; c_scenario
              </code>
              <br />
              with conservative defaults <code>d_base = 0.035</code> (3.5%),{" "}
              <code>d_guarded = 0.008</code> (0.8%), and scenario confidence{" "}
              <code>c_scenario &isin; &#123;0.65, 0.80, 0.92&#125;</code>.
            </p>
            <p>
              <strong>3. Net 12-Month ROI (%) &amp; Payback:</strong>
              <br />
              <code>
                ROI_net = ((S_labor + S_compliance - C_contract) / C_contract)
                &times; 100
              </code>
            </p>
            <p>
              <strong>4. B-BBEE Level 1 Recognized Spend (135%):</strong>
              <br />
              <code>
                Spend_recognized = 1.35 &times; C_contract (Surplus = +0.35
                &times; C_contract)
              </code>
            </p>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-surface-200/70">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent-dark">
                POPIA Section 71(3)(a)&ndash;(b) &amp; Section 72 Checklist
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mt-1">
                Non-Rubber-Stamp HITL, Explainability (XAI) &amp; Appeals Matrix
              </h3>
            </div>
            <span className="font-mono text-xs text-foreground/55">
              Engineering controls mapped to statutory clauses
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-surface-200 bg-background/60">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-surface-200 bg-surface-100/70 font-mono text-xs text-accent-light">
                  <th scope="col" className="py-3 px-4 font-semibold">
                    POPIA Statutory Clause
                  </th>
                  <th scope="col" className="py-3 px-4 font-semibold">
                    Engineering Control in Techfusion Automata Stack
                  </th>
                  <th scope="col" className="py-3 px-4 font-semibold">
                    Verification Artefact
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200/60 text-foreground/75">
                <tr>
                  <th
                    scope="row"
                    className="py-3.5 px-4 font-semibold text-foreground align-top whitespace-nowrap"
                  >
                    Sec 71(1) Non-Rubber-Stamp HITL
                  </th>
                  <td className="py-3.5 px-4 align-top leading-relaxed">
                    Decisions with <code>p &lt; 0.96</code> or adverse impact
                    pause in an interactive adjudication UI requiring human
                    sign-off (<code>Approve / Override / Escalate</code>) before
                    downstream ERP/CRM execution.
                  </td>
                  <td className="py-3.5 px-4 align-top leading-relaxed">
                    Immutable operator ID, timestamp &amp; override rationale in
                    PostgreSQL audit log
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-3.5 px-4 font-semibold text-foreground align-top whitespace-nowrap"
                  >
                    Sec 71(3)(b) Underlying Logic (XAI)
                  </th>
                  <td className="py-3.5 px-4 align-top leading-relaxed">
                    Deterministic MCP verifier pairs model outputs with
                    plain-language feature/document citations so operators and
                    data subjects can inspect <em>why</em> a case was flagged.
                  </td>
                  <td className="py-3.5 px-4 align-top leading-relaxed">
                    JSON-Schema structured rationale + source document chunk
                    pointers
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-3.5 px-4 font-semibold text-foreground align-top whitespace-nowrap"
                  >
                    Sec 71(3)(a) Representation Queue
                  </th>
                  <td className="py-3.5 px-4 align-top leading-relaxed">
                    Automated adverse notifications include a direct
                    appeal/representation link routing counter-evidence to a
                    secondary human adjudicator within SLA.
                  </td>
                  <td className="py-3.5 px-4 align-top leading-relaxed">
                    Secondary review queue state transition + SLA timer
                    telemetry
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-3.5 px-4 font-semibold text-foreground align-top whitespace-nowrap"
                  >
                    Sec 72 Onshore Residency
                  </th>
                  <td className="py-3.5 px-4 align-top leading-relaxed">
                    Inference and PII storage pinned to{" "}
                    <code>AWS af-south-1</code> (Cape Town),{" "}
                    <code>Azure South Africa North</code>, or client VPC with
                    zero third-party model training.
                  </td>
                  <td className="py-3.5 px-4 align-top leading-relaxed">
                    Regional VPC routing &amp; PII tokenisation boundary log
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div
          id="popia-workflow-matrix"
          className="mt-10 pt-8 border-t border-surface-200/70 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent-dark">
                Workflow-Specific POPIA Section 71(3) Engineering Matrix
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mt-1">
                Credit, ATS Hiring &amp; Procurement HITL Controls
              </h3>
            </div>
            <span className="font-mono text-xs text-foreground/55">
              Anti-rubber-stamp dwell logs &amp; zero LLM training
            </span>
          </div>

          <div className="rounded-xl border border-surface-200 bg-background/70 p-5 text-sm text-foreground/80 leading-relaxed">
            <p>
              <strong className="text-foreground">
                Why POPIA Section 71 Fails When Teams Use &ldquo;Rubber-Stamp&rdquo; Approvals:
              </strong>{" "}
              Section 71(1) restricts decisions based <em>solely</em> on
              automated processing. A dashboard where an operator clicks
              &ldquo;Approve All&rdquo; across dozens of files in seconds fails
              the statutory threshold. Techfusion Automata&apos;s MCP
              adjudication shell enforces workflow-specific queues across{" "}
              <strong className="text-foreground">
                credit scoring, ATS hiring, and vendor procurement
              </strong>{" "}
              with mandatory human override authority on adverse outcomes,
              logged reviewer dwell times (
              <code className="font-mono text-xs text-accent-light">
                dwell_time_ms
              </code>
              ), plain-language Section 71(3)(b) factor explanations, SLA-backed
              Section 71(3)(a) representation windows, and strict{" "}
              <strong className="text-foreground">
                zero third-party LLM training
              </strong>{" "}
              in South African cloud regions (
              <code className="font-mono text-xs text-accent-light">
                AWS af-south-1
              </code>{" "}
              Cape Town or{" "}
              <code className="font-mono text-xs text-accent-light">
                Azure South Africa North
              </code>{" "}
              Johannesburg).
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-surface-200 bg-background/60">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-surface-200 bg-surface-100/70 font-mono text-xs text-accent-light">
                  <th scope="col" className="py-3 px-4 font-semibold">
                    Workflow
                  </th>
                  <th scope="col" className="py-3 px-4 font-semibold">
                    Automated Trigger
                  </th>
                  <th scope="col" className="py-3 px-4 font-semibold">
                    Mandatory HITL Gate
                  </th>
                  <th scope="col" className="py-3 px-4 font-semibold">
                    Sec 71(3)(a)&ndash;(b) XAI &amp; Representation
                  </th>
                  <th scope="col" className="py-3 px-4 font-semibold">
                    Anti-Rubber-Stamp Audit Log
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200/60 text-foreground/75">
                {POPIA_WORKFLOW_MATRIX.map((row) => (
                  <tr key={row.workflow}>
                    <th
                      scope="row"
                      className="py-3.5 px-4 font-semibold text-foreground align-top whitespace-nowrap"
                    >
                      {row.workflow}
                    </th>
                    <td className="py-3.5 px-4 align-top leading-relaxed">
                      {row.trigger}
                    </td>
                    <td className="py-3.5 px-4 align-top leading-relaxed">
                      {row.hitlGate}
                    </td>
                    <td className="py-3.5 px-4 align-top leading-relaxed">
                      {row.xaiAndRepresentation}
                    </td>
                    <td className="py-3.5 px-4 align-top leading-relaxed">
                      {row.antiRubberStampLog}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

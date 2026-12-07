"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Cpu,
  Database,
  Download,
  Layers,
  Play,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

const CHAPTERS = [
  { label: "0:00 Intro", seconds: 0 },
  { label: "0:27 Lead Gen & Data Leaks", seconds: 27.5 },
  { label: "1:30 4 Principles", seconds: 89.5 },
  { label: "2:38 Graduated Autonomy", seconds: 158 },
  { label: "3:04 Live CRM Telemetry", seconds: 183.6 },
  { label: "3:21 Client Proof", seconds: 201 },
  { label: "4:28 5–14 Day Wedge", seconds: 268 },
];

const PRINCIPLES = [
  {
    num: "01",
    title: "Deterministic Backbone First, AI Second",
    summary:
      "Agents handle research, extraction, scoring, and conversation — never state management. Every workflow sits on a strict state machine with hard deduplication, math checksums, rate limits, and 24/7 watchdogs.",
    icon: Workflow,
  },
  {
    num: "02",
    title: "ICP-First & Stack-Agnostic",
    summary:
      "We never force a single channel or rip out working software. LinkedIn, cold email, WhatsApp, or regional trade directories run as swappable adapters wired into HubSpot, Salesforce, Pipedrive, Xero, Sage, or PostgreSQL.",
    icon: Layers,
  },
  {
    num: "03",
    title: "Sovereign & Owned (Optional Self-Hosted AI)",
    summary:
      "You own the code, workflows, and data. When commercial IP or POPIA/GDPR compliance matters, we run self-hosted models directly on your own server — zero third-party data leakage and zero compounding seat fees.",
    icon: Cpu,
  },
  {
    num: "04",
    title: "Graduated Autonomy & Shadow-Mode Proof",
    summary:
      "We never turn an unguarded AI loose on Day 1. Lead-gen reply agents start in 1-click Human-in-the-Loop approval mode until accuracy crosses 95%, and document pipelines run in parallel shadow mode against real historical data before cutover.",
    icon: ShieldCheck,
  },
];

const CLIENT_PROOF = [
  {
    region: "Wholesale & Distribution",
    metric: "10× Throughput",
    client: "Henry Cumines / UCS Global",
    detail:
      "Order Management System modernisation and automated multi-line PDF PO-to-supplier splitting against live stock tables. Collapsed 3 business days of manual admin down to under 3 minutes without adding headcount.",
    highlight: true,
  },
  {
    region: "United States · Verified Reference Letter",
    metric: "B2B Conversion",
    client: "OakFloors New York (US)",
    detail:
      "Enterprise B2B conversational website conversion engine, dynamic sales collateral generation, and live engagement telemetry.",
    highlight: false,
  },
  {
    region: "Sweden / EU · CEO Reference on File",
    metric: "Multi-Channel AI",
    client: "Levatus i Norden AB",
    detail:
      "Frontend engineering, AI-assisted automation workflows, and multi-channel CRM conversational systems.",
    highlight: false,
  },
  {
    region: "Executed Annual MSA · 24/7 SRE",
    metric: "30+ Tables",
    client: "Dubstrata (Pty) Ltd",
    detail:
      "Turnkey 4-schema PostgreSQL/Supabase data warehouse, cloud containerization, and 24/7 managed site reliability engineering.",
    highlight: false,
  },
];

const ENGAGEMENT_STEPS = [
  {
    step: "Step 01",
    title: "Focused Scoping Call",
    detail:
      "10 min mapping your ICP & data bottlenecks, 10 min live walkthrough, 10 min scoping a Phase 1 wedge.",
  },
  {
    step: "Step 02",
    title: "Fixed-Scope SOW",
    detail:
      "1-page proposal detailing deliverables, timeline, and fixed milestone commercials within 24 hours.",
  },
  {
    step: "Step 03",
    title: "Shadow-Mode Proof",
    detail:
      "Validate accuracy and speed on your real historical data & replies before switching over your team.",
  },
  {
    step: "Step 04",
    title: "Live Cutover & SRE",
    detail:
      "Production launch with 1-page team SOPs, 24/7 dead-letter watchdogs, and optional flat monthly SRE.",
  },
];

const ECOSYSTEM_TAGS = [
  "HubSpot",
  "Salesforce",
  "Pipedrive",
  "Xero",
  "Sage",
  "QuickBooks",
  "PostgreSQL",
  "WhatsApp Business API",
  "LinkedIn & Cold Email",
  "Self-Hosted LLMs",
];

export default function BriefingPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeChapter, setActiveChapter] = useState<number>(0);

  function jumpToChapter(index: number, seconds: number) {
    setActiveChapter(index);
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = seconds;
    el.play().catch(() => {});
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HERO & VSL THEATER */}
      <section className="relative border-b border-surface-200 pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col items-start gap-4 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-100 border border-surface-200 text-xs font-mono text-emerald-400">
              <span
                className="w-2 h-2 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              <span>Pre-Call Executive Briefing &middot; 5 min</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight max-w-4xl">
              How We Engineer Owned B2B Lead-Gen &amp; Data Systems
            </h1>
            <p className="text-base md:text-lg text-foreground/75 max-w-3xl leading-relaxed">
              Watch this quick briefing ahead of our call to see the four
              engineering principles we build around, real telemetry from our
              own live engine, and verified client outcomes across three
              continents. Scroll below for the full written overview.
            </p>
          </div>

          {/* VIDEO PLAYER */}
          <div className="rounded-xl overflow-hidden border border-surface-200 bg-black shadow-2xl">
            <video
              ref={videoRef}
              src="/briefing-vsl.mp4"
              poster="/briefing-vsl-poster.jpg"
              controls
              playsInline
              preload="metadata"
              className="w-full aspect-video bg-black block"
              aria-label="Techfusion Automata 5-minute pre-call executive briefing video"
            />
          </div>

          {/* CHAPTER JUMP BAR */}
          <div
            className="mt-4 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Jump to video chapter"
          >
            {CHAPTERS.map((ch, idx) => (
              <button
                key={ch.label}
                type="button"
                onClick={() => jumpToChapter(idx, ch.seconds)}
                className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-mono border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  activeChapter === idx
                    ? "bg-emerald-500/15 border-emerald-400/60 text-emerald-300"
                    : "bg-surface-100 border-surface-200 text-foreground/80 hover:border-accent-dark hover:text-white"
                }`}
              >
                <Play className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{ch.label}</span>
              </button>
            ))}
          </div>

          {/* PRIMARY ACTIONS */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/Techfusion_Automata_Service_Offering.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download 4-Page Service Offering (PDF)</span>
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-surface-100 hover:bg-surface-200 border border-surface-200 text-white font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book or Adjust Your Call Slot</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 1: TWO OPERATIONAL LEAKS */}
      <section className="py-16 border-b border-surface-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10">
            <p className="text-xs font-mono text-emerald-400 mb-2">
              01 &middot; Primary Commercial Outcomes
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Two Operational Leaks We Eliminate
            </h2>
            <p className="text-sm md:text-base text-foreground/75 mt-2 max-w-2xl">
              Most engagements start with one focused 5–14 day wedge wired
              directly into your existing stack — with zero per-seat software
              tax.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-xl p-6 border-emerald-500/35">
              <p className="text-xs font-mono text-emerald-400 mb-2">
                Pillar 01 &middot; 5–14 Day Deployment
              </p>
              <div className="text-3xl font-semibold text-emerald-400 tabular-nums mb-2">
                &lt; 60 Seconds
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Owned B2B Lead-Gen &amp; Enquiry-to-Call Engine
              </h3>
              <p className="text-sm text-foreground/80 leading-relaxed">
                Deduplicated Account Relay outbound across LinkedIn, Email, and
                WhatsApp paired with sub-60s inbound enquiry triage,
                qualification, and direct calendar booking.
              </p>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <p className="text-xs font-mono text-foreground/70 mb-2">
                Pillar 02 &middot; 14-Day Shadow-Mode Delivery
              </p>
              <div className="text-3xl font-semibold text-white tabular-nums mb-2">
                3 Days &rarr; &lt; 3 Min
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Order, RFQ &amp; Invoice Data Streamlining
              </h3>
              <p className="text-sm text-foreground/80 leading-relaxed">
                Replaces manual PDF and Excel re-keying of purchase orders,
                multi-line RFQs, and supplier bills with deterministic math
                checksums and duplicate shields in front of your ERP.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-surface-200">
            <p className="text-xs font-mono text-foreground/65 mb-3">
              Native Ecosystem Compatibility
            </p>
            <div className="flex flex-wrap gap-2">
              {ECOSYSTEM_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-md text-xs font-mono bg-surface-100 border border-surface-200 text-foreground/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FOUR PORTABLE PRINCIPLES */}
      <section className="py-16 border-b border-surface-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10">
            <p className="text-xs font-mono text-emerald-400 mb-2">
              02 &middot; Engineering Philosophy
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Four Portable Engineering Principles
            </h2>
            <p className="text-sm md:text-base text-foreground/75 mt-2 max-w-2xl">
              We do not force a rigid SaaS product. We apply these four
              principles directly where they create the highest leverage in your
              business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.num} className="glass-panel rounded-xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-emerald-400 tabular-nums">
                      Principle {item.num}
                    </span>
                    <Icon
                      className="w-4 h-4 text-emerald-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE REFERENCE ENGINE TELEMETRY */}
      <section className="py-16 border-b border-surface-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10">
            <p className="text-xs font-mono text-emerald-400 mb-2">
              03 &middot; Dogfooded Production Proof
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Our Own Live Reference Engine Telemetry
            </h2>
            <p className="text-sm md:text-base text-foreground/75 mt-2 max-w-2xl">
              We run these exact four principles internally on our owned Laravel
              CRM and self-hosted Qwen3-4B inference server.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-panel rounded-xl p-5">
              <div className="text-xs font-mono text-foreground/70 mb-1">
                Synced ICP Pipeline
              </div>
              <div className="text-2xl md:text-3xl font-semibold text-emerald-400 tabular-nums">
                724
              </div>
              <p className="text-xs text-foreground/70 mt-1">
                Deduplicated leads across 3 verticals &amp; 5 channels
              </p>
            </div>
            <div className="glass-panel rounded-xl p-5">
              <div className="text-xs font-mono text-foreground/70 mb-1">
                Active Outreach
              </div>
              <div className="text-2xl md:text-3xl font-semibold text-white tabular-nums">
                225
              </div>
              <p className="text-xs text-foreground/70 mt-1">
                Multi-channel touches executed by workers
              </p>
            </div>
            <div className="glass-panel rounded-xl p-5">
              <div className="text-xs font-mono text-foreground/70 mb-1">
                Self-Hosted Qwen3-4B
              </div>
              <div className="text-2xl md:text-3xl font-semibold text-emerald-400 tabular-nums">
                108,032
              </div>
              <p className="text-xs text-foreground/70 mt-1">
                Local LLM inferences &middot; 99.999% uptime
              </p>
            </div>
            <div className="glass-panel rounded-xl p-5">
              <div className="text-xs font-mono text-foreground/70 mb-1">
                Per-Seat SaaS Tax
              </div>
              <div className="text-2xl md:text-3xl font-semibold text-white tabular-nums">
                $0 / Seat
              </div>
              <p className="text-xs text-foreground/70 mt-1">
                186,753 local embeddings &middot; zero IP leakage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: VERIFIED CLIENT WORK */}
      <section className="py-16 border-b border-surface-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-emerald-400 mb-2">
                04 &middot; Selected Client Verification
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
                Verified Work &amp; Measured Impact
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span>View full case studies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_PROOF.map((item) => (
              <div
                key={item.client}
                className={`glass-panel rounded-xl p-6 ${
                  item.highlight ? "border-emerald-500/40" : ""
                }`}
              >
                <p className="text-xs font-mono text-foreground/65 mb-2">
                  {item.region}
                </p>
                <div className="text-2xl font-semibold text-emerald-400 tabular-nums mb-1">
                  {item.metric}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.client}
                </h3>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: ENGAGEMENT MODEL & CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10">
            <p className="text-xs font-mono text-emerald-400 mb-2">
              05 &middot; Milestone-Gated Delivery
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Start With One Wedge. Expand on Proof.
            </h2>
            <p className="text-sm md:text-base text-foreground/75 mt-2 max-w-2xl">
              Fixed-fee, milestone-gated engagements with zero open-ended hourly
              billing. Expand into margin governance or full Sovereign
              Commercial OS consolidation only after Phase 1 proves ROI.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {ENGAGEMENT_STEPS.map((s) => (
              <div key={s.step} className="glass-panel rounded-xl p-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {s.step}
                </span>
                <h3 className="text-base font-semibold text-white mb-1.5">
                  {s.title}
                </h3>
                <p className="text-xs text-foreground/75 leading-relaxed">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="glass-panel rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-emerald-500/35">
            <div>
              <h3 className="text-xl font-semibold text-white mb-1">
                Ready for our scoping conversation?
              </h3>
              <p className="text-sm text-foreground/75 max-w-xl">
                Bring your top lead-gen or data bottleneck — we&apos;ll map the
                exact architecture live and confirm whether a 5–14 day Phase 1
                sprint makes financial sense.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/Techfusion_Automata_Service_Offering.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-surface-100 hover:bg-surface-200 border border-surface-200 text-white text-sm font-medium transition-colors"
              >
                <Database className="w-4 h-4" aria-hidden="true" />
                <span>Service Offering PDF</span>
              </a>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-neutral-950 text-sm font-medium transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Schedule / Manage Call</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLUEPRINTS_CATALOG } from "@/lib/blueprints-catalog";

export const metadata: Metadata = {
  title: "Architecture Blueprints Library (97 Systems)",
  description:
    "Explore 97 deterministic B2B automation, ERP/CRM integration, and sovereign AI engineering blueprints by Techfusion Automata (Pty) Ltd.",
  alternates: {
    canonical: "https://techfusion-ventures.xyz/blueprints",
  },
  openGraph: {
    title: "Architecture Blueprints Library (97 Systems) | Techfusion Automata (Pty) Ltd",
    description:
      "Explore 97 deterministic B2B automation, ERP/CRM integration, and sovereign AI engineering blueprints.",
    url: "https://techfusion-ventures.xyz/blueprints",
    type: "website",
  },
};

export default function BlueprintsIndexPage() {
  const entries = Object.values(BLUEPRINTS_CATALOG);
  const blueprintsIndexJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://techfusion-ventures.xyz/blueprints#collection",
        url: "https://techfusion-ventures.xyz/blueprints",
        name: "97 Production Architecture Blueprints",
        description:
          "Catalogue of 97 deterministic B2B automation, ERP/CRM integration, and sovereign AI blueprints.",
        inLanguage: "en-ZA",
        isPartOf: { "@id": "https://techfusion-ventures.xyz/#website" },
        publisher: { "@id": "https://techfusion-ventures.xyz/#organization" },
        numberOfItems: entries.length,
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
            name: "Blueprints",
            item: "https://techfusion-ventures.xyz/blueprints",
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] px-5 pt-28 pb-24 text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blueprintsIndexJsonLd),
        }}
      />
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-3xl">
          <div className="text-xs font-bold tracking-widest text-emerald-400 uppercase">
            TECHFUSION AUTOMATA · ARCHITECTURE LIBRARY
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            97 Production Architecture Blueprints
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Select any blueprint below to unlock the 5-page Obsidian-Silver PDF dossier, cost-of-inaction calculator, and stack-aware implementation prompt.
          </p>
        </div>

        <section
          id="sa-po-to-erp-checklist"
          aria-labelledby="sa-po-to-erp-heading"
          className="mb-10 rounded-2xl border border-slate-800 bg-[#141416] p-6"
        >
          <div className="mb-5 max-w-3xl">
            <div className="text-xs font-bold tracking-widest text-emerald-400 uppercase">
              SA DISTRIBUTOR REFERENCE PATTERN · SAGE &amp; XERO PO-TO-ERP
            </div>
            <h2
              id="sa-po-to-erp-heading"
              className="mt-1.5 text-xl font-bold text-white"
            >
              4-Stage PO-to-ERP Architecture Checklist
            </h2>
            <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
              Production pattern for South African wholesale distributors running{" "}
              <strong className="text-white">Sage (Business Cloud, 200, Evolution)</strong> and{" "}
              <strong className="text-white">Xero</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-[#0B0B0C] p-4">
              <div className="text-xs font-mono font-semibold text-emerald-300">
                01 · 4-Stage Pipeline
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Email / WhatsApp ingestion &rarr; Vision LLM &amp; deterministic schema extraction
                &rarr; <strong className="text-white">Supplier-to-Internal SKU Alias Cross-Reference Table</strong>{" "}
                &rarr; REST API or batch staging post to Sage or Xero.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B0B0C] p-4">
              <div className="text-xs font-mono font-semibold text-emerald-300">
                02 · SARS 15% VAT &amp; 3-Way Match Gate
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Automated Valid Tax Invoice verification (supplier VAT number, 15% VAT isolation)
                paired with line-level PO / GRN / Invoice reconciliation before posting.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B0B0C] p-4">
              <div className="text-xs font-mono font-semibold text-emerald-300">
                03 · HITL Exception Queue &amp; SHA-256 Idempotency
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Routes &gt;5% price variances, unmapped SKUs, or missing VAT IDs to an operator
                approval queue while deduplicating repeat PDFs via SHA-256 content hashing.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B0B0C] p-4">
              <div className="text-xs font-mono font-semibold text-emerald-300">
                04 · Load-Shedding Cloud Queueing
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Hosted in <strong className="text-white">AWS Africa (af-south-1, Cape Town)</strong>{" "}
                or <strong className="text-white">Azure South Africa North</strong> so inbound
                warehouse and supplier queues survive local power or ISP drops.
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {entries.map((bp) => (
            <Link
              key={bp.keyword}
              href={`/blueprints/${bp.keyword.toLowerCase()}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#141416] p-5 transition hover:border-emerald-400/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-bold tracking-widest text-emerald-300 uppercase">
                    {bp.keyword}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:text-emerald-400" />
                </div>
                <h2 className="mt-3 text-base font-bold leading-snug text-white">
                  {bp.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {bp.outcome}
                </p>
              </div>
              <div className="mt-4 border-t border-slate-800/80 pt-3 text-[11px] font-medium text-slate-500">
                {bp.clusterLabel}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

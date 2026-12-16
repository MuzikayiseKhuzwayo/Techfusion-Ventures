import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Calendar, ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/lib/insights";
import { BOOKING_URL } from "@/lib/booking";

const SITE_URL = "https://techfusion-ventures.xyz";

export const metadata: Metadata = {
  title: "Venture Insights",
  description:
    "Empirical field data and concise venture insights on operational revenue leaks and autonomous AI infrastructure from Techfusion Ventures.",
  alternates: {
    canonical: `${SITE_URL}/insights`,
  },
  openGraph: {
    title: "Venture Insights | Techfusion Ventures",
    description:
      "Empirical field data and concise venture insights on operational revenue leaks and autonomous AI infrastructure from Techfusion Ventures.",
    url: `${SITE_URL}/insights`,
    siteName: "Techfusion Automata (Pty) Ltd",
    type: "website",
    images: [
      {
        url: "/research/visuals/05-og-hero-1200x630.png",
        width: 1200,
        height: 630,
        alt: "Techfusion Ventures Insights",
      },
    ],
  },
};

export default function InsightsIndexPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/insights#collection`,
    name: "Techfusion Ventures Insights",
    description:
      "Concise field insights from Techfusion Ventures and Techfusion Automata.",
    url: `${SITE_URL}/insights`,
    publisher: {
      "@type": "Organization",
      name: "Techfusion Automata (Pty) Ltd",
      url: SITE_URL,
    },
    hasPart: INSIGHTS.map((item) => ({
      "@type": "Article",
      headline: item.title,
      description: item.metaDescription,
      datePublished: item.publishedAt,
      url: `${SITE_URL}/insights/${item.slug}`,
    })),
  };

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-5xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <header className="max-w-2xl mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-surface-200 bg-surface-100/80 text-accent-light text-xs font-medium mb-5">
          <BookOpen className="w-3.5 h-3.5 text-accent-dark" aria-hidden="true" />
          <span>Venture Insights</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground mb-4 leading-tight">
          Field Data &amp;{" "}
          <span className="text-gradient">Market Insights</span>
        </h1>
        <p className="text-foreground/75 text-base md:text-lg leading-relaxed">
          Short empirical briefs on where paid acquisition and manual intake
          leak revenue — and how autonomous AI captures the gap.
        </p>
      </header>

      <section aria-label="Published insights" className="space-y-8 mb-16">
        {INSIGHTS.map((dispatch) => (
          <article
            key={dispatch.slug}
            className="rounded-2xl border border-surface-200 bg-surface-100/45 overflow-hidden hover:border-accent-dark/70 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-surface-200 bg-background/70 flex items-center justify-center p-5">
                <Link
                  href={`/insights/${dispatch.slug}`}
                  className="block w-full overflow-hidden rounded-xl border border-surface-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
                >
                  <Image
                    src={dispatch.ogImage}
                    alt={dispatch.ogImageAlt}
                    width={1200}
                    height={630}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </Link>
              </div>

              <div className="lg:col-span-7 p-7 md:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-3 text-xs text-foreground/60">
                    <span className="text-accent-light font-medium">
                      {dispatch.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={dispatch.publishedAt}>
                      {dispatch.publishedLabel}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{dispatch.readTime}</span>
                  </div>

                  <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground mb-3 leading-snug">
                    <Link
                      href={`/insights/${dispatch.slug}`}
                      className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                    >
                      {dispatch.title}
                    </Link>
                  </h2>

                  <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                    {dispatch.metaDescription}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-surface-200/70">
                  <span className="text-xs text-foreground/60">
                    By {dispatch.authorName} · {dispatch.organization}
                  </span>
                  <Link
                    href={`/insights/${dispatch.slug}`}
                    aria-label={`Read insight: ${dispatch.shortTitle}`}
                    className="h-9 px-4 rounded-lg bg-accent-light text-background text-sm font-medium inline-flex items-center gap-2 hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Read Insight
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-surface-200 bg-surface-100/35 p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2">
            Want to benchmark your clinic or portfolio group?
          </h2>
          <p className="text-sm text-foreground/70 leading-relaxed">
            Book a 30-minute call to test your Meta Ads response time and model
            recoverable monthly bookings.
          </p>
        </div>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="h-10 px-5 rounded-lg bg-accent-light text-background text-sm font-medium inline-flex items-center gap-2 hover:bg-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Calendar className="w-4 h-4" />
          Book a 30-Min Call
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
}

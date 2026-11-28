import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import { INSIGHTS, getInsightBySlug } from "@/lib/insights";
import { BOOKING_URL } from "@/lib/booking";

const SITE_URL = "https://techfusion-ventures.xyz";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INSIGHTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dispatch = getInsightBySlug(slug);

  if (!dispatch) {
    return { title: "Insight Not Found" };
  }

  const canonicalUrl = `${SITE_URL}/insights/${dispatch.slug}`;

  return {
    title: dispatch.title,
    description: dispatch.metaDescription,
    keywords: dispatch.tags,
    authors: [
      {
        name: `${dispatch.authorName}, ${dispatch.authorRole} — ${dispatch.organization}`,
      },
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      siteName: "Techfusion Automata (Pty) Ltd",
      title: dispatch.title,
      description: dispatch.metaDescription,
      publishedTime: dispatch.publishedAt,
      authors: [dispatch.authorName],
      tags: dispatch.tags,
      images: [
        {
          url: dispatch.ogImage,
          width: 1200,
          height: 630,
          alt: dispatch.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dispatch.title,
      description: dispatch.metaDescription,
      images: [dispatch.ogImage],
    },
  };
}

export default async function InsightDispatchPage({ params }: PageProps) {
  const { slug } = await params;
  const dispatch = getInsightBySlug(slug);

  if (!dispatch) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/insights/${dispatch.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonicalUrl}#article`,
    headline: dispatch.title,
    description: dispatch.metaDescription,
    image: `${SITE_URL}${dispatch.ogImage}`,
    datePublished: dispatch.publishedAt,
    dateModified: dispatch.publishedAt,
    articleSection: dispatch.category,
    keywords: dispatch.tags.join(", "),
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: dispatch.authorName,
      jobTitle: `${dispatch.authorRole} — ${dispatch.organization}`,
      url: "https://muzikhuzwayo.xyz",
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Techfusion Automata (Pty) Ltd",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/techfusion_automata_jpg_nobg.png`,
      },
    },
    mainEntityOfPage: canonicalUrl,
    citation: dispatch.pillarStudyUrl,
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-16 max-w-3xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-accent-light transition-colors focus-visible:outline-none focus-visible:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Insights
        </Link>
      </nav>

      <article className="space-y-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-foreground/60">
            <span className="px-2.5 py-1 rounded-full border border-surface-200 bg-surface-100/80 text-accent-light font-medium">
              {dispatch.category}
            </span>
            <time dateTime={dispatch.publishedAt}>
              {dispatch.publishedLabel}
            </time>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{dispatch.readTime}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
            {dispatch.title}
          </h1>

          <p className="text-sm text-foreground/65">
            By{" "}
            <strong className="font-medium text-accent-light">
              {dispatch.authorName}
            </strong>{" "}
            · {dispatch.organization}
          </p>
        </header>

        <figure className="rounded-2xl border border-surface-200 bg-surface-100/40 overflow-hidden">
          <Image
            src={dispatch.ogImage}
            alt={dispatch.ogImageAlt}
            width={1200}
            height={630}
            className="w-full h-auto block"
            priority
          />
          <figcaption className="px-5 py-3 border-t border-surface-200 text-xs text-foreground/60 flex flex-wrap items-center justify-between gap-2">
            <span>
              Mystery-shopper audit of 179 Meta Ads dental advertisers across 26
              countries.
            </span>
            <span className="text-foreground/50">Source: Techfusion Alchemy</span>
          </figcaption>
        </figure>

        <div className="space-y-5 text-base md:text-[17px] text-foreground/85 leading-relaxed">
          <p>
            High-LTV dental clinics buy clicks for{" "}
            <span className="tabular-nums">$17,500–$35,000</span> full-arch
            implants and <span className="tabular-nums">$5,000+</span>{" "}
            Invisalign cases, yet still run paid acquisition on 2012 inbox
            infrastructure. In its{" "}
            <a
              href={dispatch.pillarStudyUrl}
              className="text-accent-light underline decoration-accent-dark underline-offset-4 hover:text-white hover:decoration-accent-light transition-colors"
            >
              2026 Global Dental Lead Response Benchmark
            </a>
            , our automation studio{" "}
            <strong className="font-semibold text-foreground">
              Techfusion Alchemy
            </strong>{" "}
            mystery-shopped{" "}
            <strong className="font-semibold text-foreground tabular-nums">
              179 independent dental and orthodontic clinics
            </strong>{" "}
            actively spending on Meta Ads across{" "}
            <strong className="font-semibold text-foreground tabular-nums">
              26 countries
            </strong>
            .
          </p>
        </div>

        <blockquote className="rounded-2xl border border-surface-200 bg-surface-100/55 p-6 border-l-2 border-l-accent-light">
          <p className="text-xs font-medium text-accent-dark mb-2">
            Key Finding
          </p>
          <p className="text-lg md:text-xl font-medium text-foreground leading-relaxed tabular-nums">
            <strong className="font-semibold text-white">
              {dispatch.headlineFinding.highlight}
            </strong>{" "}
            {dispatch.headlineFinding.body}
          </p>
        </blockquote>

        <section className="space-y-4">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground">
            What the Field Data Shows
          </h2>
          <p className="text-base text-foreground/80 leading-relaxed">
            Clinics assume their growth bottleneck is ad targeting or creative
            fatigue. The{" "}
            <a
              href={dispatch.pillarStudyUrl}
              className="text-accent-light underline decoration-accent-dark underline-offset-4 hover:text-white hover:decoration-accent-light transition-colors"
            >
              full 179-clinic funnel breakdown on Techfusion Alchemy
            </a>{" "}
            proves the leak happens in the 15 minutes between click and
            conversation:
          </p>

          <ul className="space-y-3 rounded-2xl border border-surface-200 bg-surface-100/35 p-5">
            {dispatch.keyFindings.map((item) => (
              <li
                key={item.lead}
                className="flex items-start gap-3 text-sm md:text-base text-foreground/85 leading-relaxed"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-accent-light shrink-0 mt-2.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-foreground tabular-nums">
                    {item.lead}
                  </strong>{" "}
                  {item.detail}
                  {item.codeTag && (
                    <>
                      {" "}
                      (
                      <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-surface-200 text-accent-light">
                        {item.codeTag}
                      </code>
                      ).
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4 pt-2">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground">
            The Takeaway
          </h2>
          <p className="text-base md:text-[17px] text-foreground/85 leading-relaxed">
            The highest-leverage AI deployments don&apos;t ask clinics to change
            their business model — they plug directly into existing paid-ad
            demand. Through{" "}
            <strong className="font-semibold text-foreground">
              Techfusion Alchemy
            </strong>
            , we deploy sub-60-second AI response and 7-day automated follow-up
            into your existing Meta Ads and booking stack, backed by a{" "}
            <strong className="font-semibold text-foreground">
              10% booked-lead increase in 30 days or 100% money-back guarantee
            </strong>
            .
          </p>
        </section>

        <section className="rounded-2xl border border-surface-200 bg-surface-100/50 p-6 md:p-7 space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Run this benchmark on your clinic or portfolio</span>
            </div>
            <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
              Explore the complete methodology and regional tables in the{" "}
              <a
                href={dispatch.pillarStudyUrl}
                className="text-accent-light underline decoration-accent-dark underline-offset-4 hover:text-white hover:decoration-accent-light transition-colors"
              >
                Techfusion Alchemy — 2026 Global Dental Lead Response Benchmark
              </a>
              , or book a 30-minute call to test your own response speed.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-5 rounded-lg bg-accent-light text-background text-sm font-medium inline-flex items-center gap-2 hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Calendar className="w-4 h-4" />
              Book a 30-Min Audit Call
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}

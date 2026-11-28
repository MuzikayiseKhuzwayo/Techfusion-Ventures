export interface InsightDispatch {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  publishedAt: string;
  publishedLabel: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  organization: string;
  metaDescription: string;
  ogImage: string;
  ogImageAlt: string;
  tags: string[];
  pillarStudyUrl: string;
  headlineFinding: {
    highlight: string;
    body: string;
  };
  keyFindings: {
    lead: string;
    detail: string;
    codeTag?: string;
  }[];
}

export const INSIGHTS: InsightDispatch[] = [
  {
    slug: "why-paid-acquisition-is-broken-for-local-healthcare-2026",
    title:
      "Why Paid Acquisition Is Broken for Local Healthcare: Field Data From 179 Dental Advertisers",
    shortTitle:
      "Why Paid Acquisition Is Broken for Local Healthcare (179-Clinic Study)",
    category: "Venture Insights",
    publishedAt: "2026-11-28",
    publishedLabel: "November 28, 2026",
    readTime: "2 min read",
    authorName: "Muzikayise Khuzwayo",
    authorRole: "Founder & CEO",
    organization: "Techfusion Ventures",
    metaDescription:
      "Field data from Techfusion Alchemy shows 97.5% of dental clinics running paid Meta Ads fail to respond within 15 minutes — exposing a massive operational arbitrage.",
    ogImage: "/research/visuals/05-og-hero-1200x630.png",
    ogImageAlt:
      "2026 Global Dental Lead Response Benchmark — 97.5% of audited clinics missed the 15-minute response window across 179 active Meta advertisers in 26 countries",
    tags: [
      "Healthcare Automation",
      "AI Infrastructure",
      "Unit Economics",
      "Techfusion Alchemy",
    ],
    pillarStudyUrl:
      "https://techfusion-alchemy.xyz/research/dental-lead-response-benchmark-2026",
    headlineFinding: {
      highlight: "97.5% (79 of 81)",
      body: "of delivered patient enquiries went unanswered inside the critical 15-minute window — and 0% triggered an instant auto-responder.",
    },
    keyFindings: [
      {
        lead: "100% in the US (27/27), Canada (10/10), UK (9/9), and Europe (9/9)",
        detail: "missed the 15-minute response window.",
      },
      {
        lead: "Only 2.5% globally (2 of 81)",
        detail: "responded inside the 5-minute gold standard.",
      },
      {
        lead: "5.8% of published clinic emails hard-bounced",
        detail:
          "including an active emergency dental advertiser with a completely full inbox",
        codeTag: "552 5.2.2",
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightDispatch | undefined {
  return INSIGHTS.find((item) => item.slug === slug);
}

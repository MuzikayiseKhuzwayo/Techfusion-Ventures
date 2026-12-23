import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/case-studies";
import { INSIGHTS } from "@/lib/insights";
import { BLUEPRINTS_CATALOG } from "@/lib/blueprints-catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://techfusion-ventures.xyz";
  const lastModified = new Date();

  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((study) => ({
    url: `${baseUrl}/case-studies/${study.slug}`,
    lastModified: new Date(study.publishedDate),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const insightRoutes: MetadataRoute.Sitemap = INSIGHTS.map((dispatch) => ({
    url: `${baseUrl}/insights/${dispatch.slug}`,
    lastModified: new Date(dispatch.publishedAt),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const blueprintRoutes: MetadataRoute.Sitemap = Object.keys(
    BLUEPRINTS_CATALOG
  ).map((keyword) => ({
    url: `${baseUrl}/blueprints/${keyword.toLowerCase()}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...caseStudyRoutes,
    {
      url: `${baseUrl}/insights`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...insightRoutes,
    {
      url: `${baseUrl}/architecture`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/blueprints`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...blueprintRoutes,
    {
      url: `${baseUrl}/research`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/calculator`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/techfusion-vs-accenture-bbd-entelect`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services/cloud-integration`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/government-solutions`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}

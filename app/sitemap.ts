import type { MetadataRoute } from "next";

import { getBlogPosts, getCaseStudies } from "@/lib/mdx";
import { getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [posts, studies] = await Promise.all([getBlogPosts(), getCaseStudies()]);

  const staticRoutes = ["", "/services", "/case-studies", "/about", "/pricing", "/blog", "/contact", "/privacy", "/terms"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date()
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt)
    })),
    ...studies.map((study) => ({
      url: `${siteUrl}/case-studies/${study.slug}`,
      lastModified: new Date(study.publishedAt)
    }))
  ];
}

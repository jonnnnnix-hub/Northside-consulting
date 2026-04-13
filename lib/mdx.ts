import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export type CaseStudyFrontmatter = {
  title: string;
  slug: string;
  excerpt: string;
  industry: string;
  serviceTypes: string[];
  featuredMetric: string;
  results: string[];
  challenge: string;
  approach: string;
  solution: string;
  testimonialQuote: string;
  testimonialAuthor: string;
  testimonialRole: string;
  publishedAt: string;
  featured: boolean;
};

export type BlogFrontmatter = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  seoTitle: string;
  seoDescription: string;
  featuredImage: string;
};

type CollectionName = "blog" | "case-studies";

type MdxItem<T> = {
  content: string;
  frontmatter: T;
};

async function readMdxFile<T>(collection: CollectionName, slug: string): Promise<MdxItem<T>> {
  const fullPath = path.join(CONTENT_ROOT, collection, `${slug}.mdx`);
  const raw = await fs.readFile(fullPath, "utf8");
  const { content, data } = matter(raw);
  return {
    content,
    frontmatter: data as T
  };
}

async function readCollection<T>(collection: CollectionName): Promise<Array<T & { content: string }>> {
  const dir = path.join(CONTENT_ROOT, collection);
  const files = await fs.readdir(dir);
  const items = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const raw = await fs.readFile(path.join(dir, file), "utf8");
        const { content, data } = matter(raw);
        return { ...(data as T), content };
      })
  );
  return items;
}

export async function getCaseStudies() {
  const items = await readCollection<CaseStudyFrontmatter>("case-studies");
  return items.sort((a, b) => Number(b.featured) - Number(a.featured));
}

export async function getCaseStudy(slug: string) {
  return readMdxFile<CaseStudyFrontmatter>("case-studies", slug);
}

export async function getBlogPosts() {
  const items = await readCollection<BlogFrontmatter>("blog");
  return items.sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}

export async function getBlogPost(slug: string) {
  return readMdxFile<BlogFrontmatter>("blog", slug);
}

export async function renderMdx(source: string): Promise<ReactNode> {
  const { content } = await compileMDX({
    source,
    options: {
      parseFrontmatter: false
    }
  });

  return content;
}

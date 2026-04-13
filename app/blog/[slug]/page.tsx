import { notFound } from "next/navigation";

import { CtaBand } from "@/components/blocks/cta-band";
import { SchemaScript } from "@/components/blocks/schema-script";
import { Container } from "@/components/ui/container";
import { Prose } from "@/components/ui/prose";
import { Tag } from "@/components/ui/tag";
import { getBlogPost, getBlogPosts, renderMdx } from "@/lib/mdx";
import { createMetadata, getSiteUrl } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPost(slug).catch(() => null);

  if (!post) {
    return createMetadata({
      title: "Post Not Found",
      description: "The requested article could not be found."
    });
  }

  return createMetadata({
    title: post.frontmatter.seoTitle,
    description: post.frontmatter.seoDescription,
    path: `/blog/${slug}`
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPost(slug).catch(() => null);

  if (!post) {
    notFound();
  }

  const content = await renderMdx(post.content);

  return (
    <>
      <SchemaScript
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.frontmatter.title,
          description: post.frontmatter.excerpt,
          datePublished: post.frontmatter.publishedAt,
          author: {
            "@type": "Organization",
            name: "Northline Labs"
          },
          publisher: {
            "@type": "Organization",
            name: "Northline Labs"
          },
          url: `${getSiteUrl()}/blog/${slug}`
        }}
      />
      <section className="pb-20 pt-16">
        <Container className="max-w-4xl">
          <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2.2rem] px-6 py-10 sm:px-8 sm:py-12">
            <Tag>{post.frontmatter.category}</Tag>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl">
              {post.frontmatter.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{post.frontmatter.excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
              <span>{formatDate(post.frontmatter.publishedAt)}</span>
              <span>{post.frontmatter.readTime}</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="max-w-4xl">
          <div className="ambient-shell fine-border lux-surface rounded-[2rem] p-6 shadow-soft sm:p-8">
            <Prose>{content}</Prose>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <CtaBand
          title="Want a tailored recommendation instead of general advice?"
          description="Bring us the real constraints and we’ll show you where better software, automation, or UX can create the fastest leverage."
        />
      </section>
    </>
  );
}

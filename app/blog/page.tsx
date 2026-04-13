import Link from "next/link";

import { CtaBand } from "@/components/blocks/cta-band";
import { LeadCaptureForm } from "@/components/blocks/lead-capture-form";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { getBlogPosts } from "@/lib/mdx";
import { createMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Resources",
  description: "Read Northline Labs insights on websites, automation, e-commerce, and SMB growth systems.",
  path: "/blog"
});

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const formEndpoint = process.env.FORMSPREE_ENDPOINT;

  return (
    <>
      <section className="pb-20 pt-16">
        <Container>
          <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2rem] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr] lg:items-end">
              <SectionHeading
                eyebrow="Resources"
                title="Straightforward insights for operators who need technology to perform."
                description="Northline Labs publishes practical guidance around websites, custom software, e-commerce systems, and operational automation for growing SMBs."
              />
              <div className="premium-note rounded-[1.6rem] px-5 py-5 sm:px-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">Editorial posture</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  These pieces are written for owners and operators who want clearer decisions, not inflated thought leadership or vague trend commentary.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group hover-polish signal-glow fine-border flex h-full flex-col rounded-[1.75rem] p-6 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-4 ${
                index === 0 ? "capability-card bg-[linear-gradient(180deg,rgba(181,148,95,0.08),rgba(255,255,255,0.98))]" : "capability-card bg-white"
              }`}
            >
              <div className="trust-panel rounded-[1.5rem] p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">{post.category}</p>
                <p className="mt-6 text-sm text-blue-50">{post.featuredImage}</p>
              </div>
              <div className="mt-5 flex items-center gap-3 text-sm text-slate-500">
                <Tag>{post.category}</Tag>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 [text-wrap:balance]">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
              <div className="mt-auto pt-6 text-sm text-slate-500">{formatDate(post.publishedAt)}</div>
            </Link>
          ))}
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="trust-panel rounded-[2rem] px-6 py-10 text-white shadow-soft sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">Lead Magnet</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight [text-wrap:balance]">Free Download: The SMB Tech Stack Guide</h2>
                <p className="mt-4 max-w-xl text-base leading-8 text-blue-50">
                  Get the 10 tools and system decisions we use to replace chaos, reduce admin overhead, and create cleaner operations.
                </p>
              </div>
              <LeadCaptureForm endpoint={formEndpoint} />
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <CtaBand
          title="Need help applying this to your business?"
          description="If the problem feels bigger than a blog post can solve, we can review your setup directly and recommend the highest-value move."
        />
      </section>
    </>
  );
}

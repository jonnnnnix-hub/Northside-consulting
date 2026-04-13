import { notFound } from "next/navigation";

import { CtaBand } from "@/components/blocks/cta-band";
import { SchemaScript } from "@/components/blocks/schema-script";
import { Container } from "@/components/ui/container";
import { Prose } from "@/components/ui/prose";
import { Tag } from "@/components/ui/tag";
import { formatDate } from "@/lib/utils";
import { getCaseStudies, getCaseStudy, renderMdx } from "@/lib/mdx";
import { createMetadata, getSiteUrl } from "@/lib/seo";

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getCaseStudy(slug).catch(() => null);

  if (!study) {
    return createMetadata({
      title: "Case Study Not Found",
      description: "The requested case study could not be found."
    });
  }

  return createMetadata({
    title: study.frontmatter.title,
    description: study.frontmatter.excerpt,
    path: `/case-studies/${slug}`
  });
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getCaseStudy(slug).catch(() => null);

  if (!study) {
    notFound();
  }

  const content = await renderMdx(study.content);
  const frontmatter = study.frontmatter;

  return (
    <>
      <SchemaScript
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: frontmatter.title,
          description: frontmatter.excerpt,
          url: `${getSiteUrl()}/case-studies/${frontmatter.slug}`
        }}
      />
      <section className="pb-20 pt-16">
        <Container className="max-w-5xl">
          <div className="trust-panel overflow-hidden rounded-[2.5rem] px-6 py-12 text-white shadow-soft sm:px-10">
            <div className="flex flex-wrap gap-3">
              <Tag className="border-white/10 bg-white/10 text-white">{frontmatter.industry}</Tag>
              {frontmatter.serviceTypes.map((item) => (
                <Tag key={item} className="border-white/10 bg-white/10 text-blue-100">
                  {item}
                </Tag>
              ))}
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight [text-wrap:balance] sm:text-5xl">{frontmatter.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{frontmatter.excerpt}</p>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
              <span>{formatDate(frontmatter.publishedAt)}</span>
              <span>Key metric: {frontmatter.featuredMetric}</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid max-w-5xl gap-8 lg:grid-cols-[0.7fr,1.3fr]">
          <div className="space-y-6">
            <div className="fine-border capability-card rounded-[1.75rem] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Challenge</p>
              <p className="mt-4 text-sm leading-7 text-slate-700">{frontmatter.challenge}</p>
            </div>
            <div className="fine-border rounded-[1.75rem] bg-[linear-gradient(180deg,rgba(37,99,235,0.08),rgba(255,255,255,0.98))] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Results</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                {frontmatter.results.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="premium-note rounded-[1.75rem] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Client POV</p>
              <p className="mt-4 text-base leading-8 text-slate-800">“{frontmatter.testimonialQuote}”</p>
              <p className="mt-4 text-sm font-semibold text-slate-950">{frontmatter.testimonialAuthor}</p>
              <p className="text-sm text-slate-500">{frontmatter.testimonialRole}</p>
            </div>
          </div>

          <div className="ambient-shell fine-border lux-surface rounded-[2rem] p-6 shadow-soft sm:p-8">
            <Prose>{content}</Prose>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <CtaBand
          title="Want a system like this for your business?"
          description="We can map the problem, estimate the upside, and show you the fastest route from manual friction to a cleaner operating system."
        />
      </section>
    </>
  );
}

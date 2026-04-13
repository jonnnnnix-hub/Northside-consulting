import { ArrowRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";

import { CtaBand } from "@/components/blocks/cta-band";
import { SchemaScript } from "@/components/blocks/schema-script";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { services, siteConfig } from "@/data/site";
import { createMetadata, getSiteUrl } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Services",
  description: "Explore software, automation, website, e-commerce, infrastructure, and retainer services from Northline Labs.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <SchemaScript
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Software development, automation, websites, and e-commerce consulting",
          provider: {
            "@type": "Organization",
            name: "Northline Labs",
            url: getSiteUrl()
          }
        }}
      />
      <section className="pb-20 pt-16">
        <Container>
          <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2rem] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr] lg:items-end">
              <SectionHeading
                eyebrow="Services"
                title="Strategic systems work for businesses that need better operating leverage."
                description="Every engagement is shaped around one question: what is the highest-value system we can improve right now to create more clarity, speed, and business control?"
              />
              <div className="premium-note rounded-[1.6rem] px-5 py-5 sm:px-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">Advisory Lens</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  We do not treat websites, automation, infrastructure, and software as separate silos. The point is to improve how the business actually performs.
                </p>
                <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <span className="rounded-full border border-[rgba(181,148,95,0.24)] bg-[rgba(181,148,95,0.08)] px-3 py-1.5">
                    Operator-minded
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">High-trust delivery</span>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">Built to compound</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="space-y-8">
          {services.map((service) => (
            <div
              key={service.slug}
              className="ambient-shell fine-border capability-card grid gap-8 overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:grid-cols-[0.9fr,1.1fr]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <service.icon className="h-12 w-12 rounded-2xl bg-blue-50 p-3 text-blue-700" />
                  <Tag className="border-[rgba(181,148,95,0.24)] bg-[rgba(181,148,95,0.08)] text-[#8e6c37]">
                    {service.pricingLabel}
                  </Tag>
                </div>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance]">{service.title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-600">{service.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.featured ? <Tag className="bg-slate-950 text-white">Core offer</Tag> : null}
                  <Tag className="bg-white text-slate-700">AI-enabled where useful</Tag>
                </div>
                <div className="mt-6 rounded-[1.5rem] bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Ideal fit</p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{service.idealClient}</p>
                </div>
                <div className="mt-4 rounded-[1.4rem] border border-dashed border-[rgba(181,148,95,0.3)] bg-[rgba(181,148,95,0.05)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8e6c37]">Engagement note</p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    Most clients do not need this in isolation. We usually connect it to reporting, conversion, operations, or long-term support.
                  </p>
                </div>
              </div>

              <div className="grid gap-6">
                <div className="rounded-[1.5rem] bg-[linear-gradient(180deg,rgba(37,99,235,0.08),rgba(255,255,255,0.98))] p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Deliverables</p>
                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-[1.25rem] bg-white px-4 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                        <span className="text-sm leading-7 text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[1.5rem] bg-slate-50 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Technology stack</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.tech.map((tech) => (
                      <Tag key={tech} className="bg-white text-slate-700">
                        {tech}
                      </Tag>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href="/contact"
                    className="luxe-button inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-900/90 bg-[linear-gradient(180deg,#10223b_0%,#0b1728_100%)] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_35px_rgba(15,23,42,0.16)] transition duration-300 hover:-translate-y-0.5 hover:border-blue-900 hover:bg-[linear-gradient(180deg,#14305a_0%,#0e1f36_100%)]"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.04)]">
                    <Sparkles className="h-4 w-4 text-blue-700" />
                    AI-enabled delivery where it creates real leverage
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="ambient-shell fine-border lux-surface overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <SectionHeading
              eyebrow="Why us"
              title="DIY, freelancer, or Northline Labs?"
              description="Most businesses are not deciding whether to buy software. They are deciding how much risk, clarity, and accountability they want attached to the project."
            />
            <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <thead className="bg-slate-950 text-sm text-white">
                    <tr>
                      <th className="px-5 py-4">Category</th>
                      <th className="px-5 py-4">DIY</th>
                      <th className="px-5 py-4">Freelancer</th>
                      <th className="px-5 py-4">Northline Labs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {siteConfig.comparisonRows.map((row, index) => (
                      <tr key={row.label} className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <td className="px-5 py-4 font-semibold text-slate-950">{row.label}</td>
                        <td className="px-5 py-4 text-sm leading-7 text-slate-600">{row.diy}</td>
                        <td className="px-5 py-4 text-sm leading-7 text-slate-600">{row.freelancer}</td>
                        <td className="px-5 py-4 text-sm leading-7 text-slate-700">{row.us}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <CtaBand
          title="Need help deciding what to build first?"
          description="We can map the bottleneck, identify the best ROI opportunity, and recommend the right engagement model in one call."
        />
      </section>
    </>
  );
}

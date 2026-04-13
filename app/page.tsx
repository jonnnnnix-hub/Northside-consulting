import Link from "next/link";
import { ArrowRight, CheckCircle2, MoveRight } from "lucide-react";

import { CtaBand } from "@/components/blocks/cta-band";
import { SchemaScript } from "@/components/blocks/schema-script";
import { TestimonialCarousel } from "@/components/blocks/testimonial-carousel";
import { TrustBadges } from "@/components/blocks/trust-badges";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { outcomeHighlights, painPoints, services, siteConfig } from "@/data/site";
import { getCaseStudies } from "@/lib/mdx";
import { createMetadata, getSiteUrl } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Northline Labs",
  description:
    "Northline Labs builds software, automation, websites, and e-commerce systems for growing SMBs in Los Angeles and beyond."
});

const executiveSignals = [
  {
    label: "What clients buy",
    value: "Clearer systems, stronger positioning, fewer operational leaks"
  },
  {
    label: "How we engage",
    value: "Project buildouts backed by a long-term retainer model"
  },
  {
    label: "What we optimize for",
    value: "Time saved, revenue protected, conversion improved, decisions clarified"
  }
];

const heroSignals = [
  {
    label: "Response window",
    value: "Within 1 business day"
  },
  {
    label: "Typical fit",
    value: "SMBs in a growth or modernization phase"
  },
  {
    label: "Engagement style",
    value: "Build project with ongoing advisory continuity"
  }
];

const operatingSignals = [
  {
    label: "Decision posture",
    value: "Business-first recommendations with technical depth behind them"
  },
  {
    label: "Delivery posture",
    value: "Clear milestones, visible progress, and fewer hidden handoffs"
  },
  {
    label: "Optimization posture",
    value: "Measure what changed, then decide what should improve next"
  }
];

const partnershipNotes = [
  "We diagnose the business problem before recommending the build.",
  "We design for long-term support, not handoff-and-disappear delivery.",
  "We use AI where it adds leverage, not where it adds noise."
];

const briefingStrip = [
  {
    id: "01",
    title: "Revenue posture",
    detail: "Sharper conversion paths, stronger storefront performance, and fewer trust leaks at the point of decision."
  },
  {
    id: "02",
    title: "Operational posture",
    detail: "Manual work removed, fragmented tools stitched together, and the hidden cost of admin drag brought back under control."
  },
  {
    id: "03",
    title: "Reporting posture",
    detail: "Cleaner management visibility, fewer spreadsheet dependencies, and better confidence in the numbers used to make decisions."
  }
];

const serviceMotions = [
  "Most often starts with disconnected tooling",
  "Usually tied to conversion or credibility risk",
  "Often triggered by merchandising or fulfillment friction",
  "Best when repetitive work is already hurting margin",
  "Useful once performance and security become business-critical",
  "Designed for clients who want continuity after launch"
];

export default async function HomePage() {
  const studies = await getCaseStudies();
  const [featuredStudy, ...secondaryStudies] = studies;

  return (
    <>
      <SchemaScript
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Northline Labs",
          url: getSiteUrl(),
          areaServed: "Los Angeles",
          description: siteConfig.description
        }}
      />

      <section className="pb-20 pt-12">
        <Container>
          <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2rem] px-5 py-10 sm:rounded-[2.2rem] sm:px-10 sm:py-12 lg:rounded-[2.35rem] lg:px-16 lg:py-16">
            <div className="grid items-start gap-14 lg:grid-cols-[1.05fr,0.95fr]">
              <div>
                <div className="flex flex-col gap-8 border-b border-slate-200/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="eyebrow-rule text-xs font-semibold uppercase tracking-[0.24em] text-blue-800">
                      Los Angeles + Remote
                    </p>
                    <h1 className="gold-rule mt-8 max-w-4xl text-[clamp(2.85rem,11vw,4.95rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-slate-950 [text-wrap:balance]">
                      Your Business Has Problems. We Build the Systems That Solve Them.
                    </h1>
                  </div>

                  <div className="premium-note w-full max-w-md rounded-[1.55rem] px-5 py-5 sm:px-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">
                      Strategic Brief
                    </p>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      Founder-led execution for businesses that need better systems, stronger trust signals, and cleaner operating discipline without adding more overhead.
                    </p>
                  </div>
                </div>

                <p className="mt-8 max-w-2xl text-[1rem] leading-8 text-slate-600 sm:text-[1.08rem]">
                  Custom software, automation, websites, and e-commerce tools built around how your business actually runs, where it is leaking time, and where it needs stronger operational control.
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Button href="/contact" className="justify-center sm:justify-start">Book a Free Strategy Call</Button>
                  <Button href="/case-studies" variant="secondary" className="justify-center sm:justify-start">
                    See Our Work
                  </Button>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <span className="rounded-full border border-[rgba(181,148,95,0.24)] bg-[rgba(181,148,95,0.08)] px-3 py-1.5">
                    Founder-led advisory
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                    Product + operations
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                    Retainer-first model
                  </span>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  {heroSignals.map((signal) => (
                    <div key={signal.label} className="signal-card rounded-[1.25rem] px-4 py-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {signal.label}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-800">{signal.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-14 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-3">
                  {siteConfig.stats.slice(0, 3).map((stat) => (
                    <div key={stat.label} className="hover-polish signal-glow rounded-[1.45rem] border border-slate-200 bg-white px-5 py-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {stat.label}
                      </p>
                      <p className="mt-4 text-3xl font-semibold text-slate-950">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="trust-panel relative overflow-hidden rounded-[1.7rem] p-5 text-white shadow-soft sm:rounded-[2rem] sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">Operating Profile</p>
                    <span className="rounded-full border border-[rgba(181,148,95,0.32)] bg-[rgba(181,148,95,0.12)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8d0a5]">
                      Intake open
                    </span>
                  </div>
                  <h2 className="mt-5 text-[1.75rem] font-semibold leading-[1.08] text-white sm:text-[2.05rem]">
                    We work like a strategic operating partner, not a production queue.
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                    Northline Labs is built for businesses that need sober technical judgment, disciplined execution, and a partner who can connect product decisions back to business impact.
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {operatingSignals.map((signal) => (
                      <div
                        key={signal.label}
                        className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-[2px]"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                          {signal.label}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-100">{signal.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-[1.3rem] border border-white/10 bg-white/5 p-4 sm:rounded-[1.55rem] sm:p-5">
                    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e2c58f]">Systems map</p>
                        <p className="mt-2 text-sm text-slate-300">
                          A serious engagement usually touches more than one layer of the business at once.
                        </p>
                      </div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">Live view</p>
                    </div>
                    <HeroSystemsDiagram />
                  </div>

                  <div className="mt-8 space-y-4">
                    {executiveSignals.map((signal) => (
                      <div key={signal.label} className="rounded-[1.35rem] border border-white/10 bg-white/5 p-5 backdrop-blur-[2px]">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">{signal.label}</p>
                        <p className="mt-3 text-sm leading-7 text-slate-200">{signal.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 grid gap-3 border-t border-white/10 pt-6">
                    {partnershipNotes.map((item) => (
                      <div key={item} className="flex items-start gap-3 text-sm leading-7 text-slate-200">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-200" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <TrustBadges />

      <section className="pb-10 pt-10">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.34fr,1fr]">
            <div className="premium-note flex h-full flex-col justify-between rounded-[1.6rem] px-5 py-6 sm:rounded-[1.9rem] sm:px-7 sm:py-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">Executive brief</p>
                <h2 className="mt-4 text-[1.9rem] font-semibold leading-[1.02] text-slate-950 [text-wrap:balance] sm:text-[2.25rem]">
                  The strongest consulting relationships start when growth, operations, and reporting are treated as one system.
                </h2>
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">
                Northline Labs is built for teams that want sharper judgment, calmer execution, and a technical partner who can improve the business from more than one angle at once.
              </p>
            </div>

            <div className="fine-border overflow-hidden rounded-[1.6rem] bg-white sm:rounded-[1.9rem]">
              <div className="grid gap-0 lg:grid-cols-3">
                {briefingStrip.map((item, index) => (
                  <div
                    key={item.id}
                    className={`briefing-card px-5 py-6 sm:px-7 sm:py-7 ${index !== briefingStrip.length - 1 ? "border-b border-slate-200 lg:border-b-0 lg:border-r" : ""}`}
                  >
                    <p className="ring-dot text-xs font-semibold uppercase tracking-[0.22em] text-[#a37b3f]">{item.id}</p>
                    <h3 className="mt-4 text-[1.45rem] font-semibold tracking-tight text-slate-950">{item.title}</h3>
                    <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr,1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Where Margin Leaks"
              title="Most growing businesses are not under-tooled. They are poorly stitched together."
              description="The usual symptoms show up as slow admin work, underperforming conversion paths, unreliable reporting, and a stack nobody fully trusts."
            />
            <div className="mt-12 grid gap-5">
              {outcomeHighlights.map((item) => (
                <div key={item.title} className="hover-polish signal-glow rounded-[1.55rem] border border-slate-200 bg-white px-6 py-6">
                  <div className="flex items-center gap-4">
                    <item.icon className="h-10 w-10 rounded-2xl bg-slate-100 p-2.5 text-slate-800" />
                    <div>
                      <p className="font-semibold text-slate-950">{item.title}</p>
                      <p className="mt-1 text-sm leading-7 text-slate-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {painPoints.map((point, index) => (
              <FadeIn key={point} delay={index * 0.04}>
                <div className="hover-polish fine-border flex gap-5 rounded-[1.65rem] bg-white p-6 sm:p-7">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-950">
                    0{index + 1}
                  </div>
                  <div>
                    <p className="text-base leading-8 text-slate-700">{point}</p>
                    <p className="mt-3 text-sm font-semibold text-slate-950">
                      This is usually a systems problem, not a staffing problem.
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Capabilities"
            title="The work spans product, operations, and digital infrastructure."
            description="Clients usually come to us for one visible problem. The real value comes from fixing the underlying system beneath it."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3 sm:mt-14 sm:gap-7">
            {services.map((service, index) => (
              <FadeIn key={service.slug} delay={index * 0.04}>
                <Link
                  href="/services"
                  className="group hover-polish signal-glow capability-card fine-border flex h-full flex-col rounded-[1.5rem] bg-white p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-4 sm:rounded-[1.75rem] sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <service.icon className="h-11 w-11 rounded-2xl bg-slate-100 p-2.5 text-slate-800" />
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Service
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-slate-950 [text-wrap:balance]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{service.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tech.slice(0, 3).map((tech) => (
                      <Tag key={tech} className="border-slate-200 bg-white text-slate-700">
                        {tech}
                      </Tag>
                    ))}
                  </div>
                  <div className="mt-6 rounded-[1.3rem] bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-700">
                    {service.idealClient}
                  </div>
                  <div className="mt-4 rounded-[1.3rem] border border-dashed border-[rgba(181,148,95,0.32)] bg-[rgba(181,148,95,0.04)] px-4 py-4 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                    {serviceMotions[index]}
                  </div>
                  <div className="mt-auto border-t border-slate-200 pt-6 text-sm font-semibold text-slate-950 transition group-hover:translate-x-1">
                    Learn More <ArrowRight className="ml-1 inline h-4 w-4" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {featuredStudy ? (
        <section className="py-24 sm:py-28">
          <Container>
            <SectionHeading
              eyebrow="Selected Results"
              title="The strongest trust signal is specific work with believable business outcomes."
              description="Northline Labs is designed to produce measurable improvements, not just cleaner interfaces."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr,0.9fr] sm:mt-14 sm:gap-7">
              <FadeIn>
                <Link
                  href={`/case-studies/${featuredStudy.slug}`}
                  className="trust-panel block overflow-hidden rounded-[1.7rem] p-6 text-white shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-4 sm:rounded-[2rem] sm:p-9"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <Tag className="border-white/10 bg-white/10 text-white">{featuredStudy.industry}</Tag>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                      Featured case study
                    </span>
                  </div>
                  <h3 className="mt-6 max-w-2xl text-[2rem] font-semibold tracking-tight [text-wrap:balance] sm:text-[2.9rem] sm:leading-[1.03]">
                    {featuredStudy.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-slate-200">{featuredStudy.excerpt}</p>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.35rem] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e2c58f]">Primary outcome</p>
                      <p className="mt-3 text-2xl font-semibold text-white">{featuredStudy.featuredMetric}</p>
                    </div>
                    <div className="rounded-[1.35rem] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e2c58f]">Business problem</p>
                      <p className="mt-3 text-sm leading-7 text-slate-200">{featuredStudy.challenge}</p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
                    {featuredStudy.results.slice(0, 3).map((result) => (
                      <div key={result} className="rounded-[1.2rem] border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-slate-200 backdrop-blur-[2px]">
                        {result}
                      </div>
                    ))}
                  </div>
                  <p className="mt-8 text-sm font-semibold text-white">
                    Read full case study <MoveRight className="ml-1 inline h-4 w-4" />
                  </p>
                </Link>
              </FadeIn>

              <div className="grid gap-6">
                {secondaryStudies.slice(0, 2).map((study, index) => (
                  <FadeIn key={study.slug} delay={index * 0.05}>
                    <Link
                      href={`/case-studies/${study.slug}`}
                      className="hover-polish signal-glow fine-border flex h-full flex-col rounded-[1.5rem] bg-white p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-4 sm:rounded-[1.75rem] sm:p-7"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <Tag>{study.industry}</Tag>
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                          {study.serviceTypes[0]}
                        </span>
                      </div>
                      <h3 className="mt-5 text-2xl font-semibold text-slate-950 [text-wrap:balance]">{study.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{study.excerpt}</p>
                      <div className="mt-6 rounded-[1.2rem] bg-slate-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Key metric</p>
                        <p className="mt-2 text-lg font-semibold text-slate-950">{study.featuredMetric}</p>
                      </div>
                      <p className="mt-auto border-t border-slate-200 pt-6 text-sm font-semibold text-slate-950">
                        View full case study <MoveRight className="ml-1 inline h-4 w-4" />
                      </p>
                    </Link>
                  </FadeIn>
                ))}
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="How We Work"
            title="A process built to create momentum without creating decision fatigue."
            description="The structure is simple on purpose: diagnose quickly, define the work clearly, deliver with discipline, and build the support layer in from the start."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-4 sm:mt-14 sm:gap-7">
            {siteConfig.process.map((step, index) => (
              <FadeIn key={step.title} delay={index * 0.05}>
                <div className="hover-polish signal-glow relative fine-border h-full rounded-[1.5rem] bg-white p-6 sm:rounded-[1.7rem] sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 font-semibold text-white">
                    {index + 1}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <TestimonialCarousel />
      </section>

      <section className="pb-24 sm:pb-28">
        <Container>
          <div className="ambient-shell fine-border lux-surface grid gap-8 overflow-hidden rounded-[1.7rem] p-6 sm:rounded-[2rem] sm:p-9 lg:grid-cols-[1fr,0.9fr]">
            <div>
              <p className="eyebrow-rule text-xs font-semibold uppercase tracking-[0.24em] text-blue-800">Partnership Model</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-[2.45rem] sm:leading-[1.08]">
                Every project is structured to become a stronger long-term operating relationship.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                The retainer model is not an upsell bolted on after launch. It is the operating logic behind the firm: build the right thing, measure the business impact, then keep improving with continuity.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/pricing" variant="secondary" className="justify-center sm:justify-start">
                  View Engagement Models
                </Button>
                <Button href="/contact" variant="ghost" className="justify-center sm:justify-start text-slate-900">
                  Discuss Your Situation
                </Button>
              </div>
            </div>
            <div className="space-y-4">
              {[
                "Launch the highest-value system first",
                "Use measurement to justify the next investment",
                "Keep improving on a support and optimization retainer"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[1.15rem] border border-slate-200 bg-slate-50 px-4 py-4">
                  <CheckCircle2 className="h-5 w-5 text-blue-700" />
                  <span className="font-medium text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <CtaBand
          title="Ready to stop losing money to broken systems?"
          description="No pressure. No bloated proposal theater. Just a focused conversation about what is slowing the business down and what a better system could look like."
        />
      </section>
    </>
  );
}

function HeroSystemsDiagram() {
  return (
    <div className="mt-5 rounded-[1.15rem] border border-white/10 bg-[#0b1424]/70 p-3 sm:rounded-[1.25rem] sm:p-4">
      <div className="grid gap-3 md:hidden">
        {[
          ["Lead Flow", "site · calls · intake"],
          ["Ops Layer", "automation · routing"],
          ["Reporting", "dashboards · margin"],
          ["Execution", "build · launch · support"],
          ["Commerce", "checkout · retention"]
        ].map(([title, subtitle]) => (
          <div key={title} className="rounded-[0.95rem] border border-white/10 bg-white/10 px-3 py-3 backdrop-blur-sm">
            <div className="ring-dot mb-2 h-2 w-2 rounded-full bg-blue-300" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">{title}</p>
            <p className="mt-1 text-[11px] text-slate-300">{subtitle}</p>
          </div>
        ))}
      </div>

      <div className="relative hidden h-52 overflow-hidden rounded-[1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))] md:block">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.09)_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute inset-x-[32%] top-[22%] h-20 rounded-full bg-[radial-gradient(circle,rgba(181,148,95,0.18),transparent_72%)] blur-xl" />
        <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">
          Live system view
        </div>

        <div className="absolute left-[18%] top-[18%] h-[1px] w-[28%] bg-blue-300/40" />
        <div className="absolute left-[46%] top-[18%] h-[32%] w-[1px] bg-blue-300/40" />
        <div className="absolute left-[18%] top-[50%] h-[1px] w-[52%] bg-blue-300/30" />
        <div className="absolute left-[70%] top-[18%] h-[32%] w-[1px] bg-blue-300/30" />
        <div className="absolute left-[70%] top-[50%] h-[1px] w-[14%] bg-blue-300/30" />

        <SignalNode className="left-[8%] top-[11%]" title="Lead Flow" subtitle="site · calls · intake" />
        <SignalNode className="left-[36%] top-[11%]" title="Ops Layer" subtitle="automation · routing" />
        <SignalNode className="left-[60%] top-[11%]" title="Reporting" subtitle="dashboards · margin" />
        <SignalNode className="left-[36%] top-[43%]" title="Execution" subtitle="build · launch · support" />
        <SignalNode className="left-[74%] top-[43%]" title="Commerce" subtitle="checkout · retention" />

        <div className="absolute bottom-4 left-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          Northline systems overview
        </div>
      </div>
    </div>
  );
}

function SignalNode({
  className,
  title,
  subtitle
}: {
  className: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className={`absolute ${className}`}>
      <div className="rounded-[0.95rem] border border-white/10 bg-white/10 px-3 py-3 backdrop-blur-sm">
        <div className="mb-2 h-2 w-2 rounded-full bg-blue-300" />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">{title}</p>
        <p className="mt-1 text-[11px] text-slate-300">{subtitle}</p>
      </div>
    </div>
  );
}

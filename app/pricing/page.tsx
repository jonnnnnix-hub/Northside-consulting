import { CtaBand } from "@/components/blocks/cta-band";
import { FaqList } from "@/components/blocks/faq-list";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Pricing",
  description: "See Northline Labs engagement models for project work, monthly growth support, and enterprise retainers.",
  path: "/pricing"
});

export default function PricingPage() {
  return (
    <>
      <section className="pb-20 pt-16">
        <Container>
          <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2rem] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1.02fr,0.98fr] lg:items-end">
              <SectionHeading
                eyebrow="Pricing"
                title="Engagement models, not commodity packages."
                description="We price around the shape of the relationship: a focused build, a monthly growth engine, or a dedicated operating retainer with priority access."
              />
              <div className="premium-note rounded-[1.6rem] px-5 py-5 sm:px-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">Investment Framing</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  The right model depends on whether you need a defined delivery sprint, sustained momentum, or a partner who stays close to the business every month.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Tag className="border-[rgba(181,148,95,0.24)] bg-[rgba(181,148,95,0.08)] text-[#8e6c37]">No bloated package tiers</Tag>
                  <Tag className="bg-white text-slate-700">Built for compounding value</Tag>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid gap-6 lg:grid-cols-3">
          {siteConfig.pricingTiers.map((tier, index) => (
            <div
              key={tier.name}
              className={`ambient-shell overflow-hidden rounded-[2rem] border p-6 sm:p-8 ${
                index === 1
                  ? "border-[rgba(181,148,95,0.3)] bg-[linear-gradient(180deg,rgba(181,148,95,0.08),rgba(255,255,255,0.98))] shadow-soft"
                  : "fine-border capability-card bg-white"
              }`}
            >
              {index === 1 ? (
                <div className="mb-5 inline-flex rounded-full border border-[rgba(181,148,95,0.28)] bg-[rgba(181,148,95,0.12)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8e6c37]">
                  Most strategic fit
                </div>
              ) : null}
              <h2 className="text-3xl font-semibold text-slate-950 [text-wrap:balance]">{tier.name}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{tier.tagline}</p>
              <div className="mt-6 rounded-[1.5rem] bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Best for</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">{tier.bestFor}</p>
              </div>
              <div className="mt-4 rounded-[1.5rem] bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">What&apos;s included</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">{tier.included}</p>
              </div>
              <div className="mt-4 rounded-[1.5rem] bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Support</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">{tier.support}</p>
              </div>
              <p className="mt-8 text-3xl font-semibold text-slate-950">{tier.startingAt}</p>
              <Button
                href="/contact"
                variant={index === 1 ? "primary" : "secondary"}
                className="mt-6 w-full justify-center"
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr]">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Questions we usually answer before a proposal goes out."
              description="Good pricing conversations are usually about fit, pace, and operating model."
            />
            <div className="premium-note mt-8 rounded-[1.6rem] px-5 py-5 sm:px-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">Good to know</p>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                If the smartest move is a lighter advisory engagement before a full build, we will say that. The goal is right-sized momentum, not forcing a larger scope.
              </p>
            </div>
          </div>
          <FaqList items={siteConfig.faqs} />
        </Container>
      </section>

      <section className="pb-24">
        <CtaBand
          title="Not sure which plan fits your business?"
          description="We can recommend the right model after one call. If a smaller advisory engagement is the smart first move, we’ll tell you that too."
        />
      </section>
    </>
  );
}

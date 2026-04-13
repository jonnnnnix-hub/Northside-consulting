import { CaseStudyFilters } from "@/components/blocks/case-study-filters";
import { CtaBand } from "@/components/blocks/cta-band";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCaseStudies } from "@/lib/mdx";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Case Studies",
  description: "See how Northline Labs helps SMBs improve operations, conversion, and visibility with custom systems.",
  path: "/case-studies"
});

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies();

  return (
    <>
      <section className="pb-20 pt-16">
        <Container>
          <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2rem] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr] lg:items-end">
              <SectionHeading
                eyebrow="Case Studies"
                title="The trust-builder is the work itself."
                description="These examples show how Northline Labs approaches real SMB constraints: time pressure, messy operations, underperforming websites, and the need for measurable outcomes."
              />
              <div className="premium-note rounded-[1.6rem] px-5 py-5 sm:px-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">Proof Standard</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  The point is not to show activity. It is to show specific business movement, believable metrics, and cleaner operating conditions after the work ships.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <CaseStudyFilters items={studies} />
        </Container>
      </section>

      <section className="pb-24">
        <CtaBand
          title="Want similar results inside your business?"
          description="We’ll show you where the current friction is, what a better system could do, and how to approach it without wasting budget."
        />
      </section>
    </>
  );
}

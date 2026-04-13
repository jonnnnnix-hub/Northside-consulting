import { CtaBand } from "@/components/blocks/cta-band";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About",
  description: "Learn how Northline Labs helps SMBs modernize operations with better software, websites, and automations.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <section className="pb-20 pt-16">
        <Container>
          <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2rem] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr] lg:items-end">
              <SectionHeading
                eyebrow="About Northline Labs"
                title="A founder-led consultancy built for businesses that have outgrown duct tape."
                description="Northline Labs exists because too many growing companies get stuck between low-trust execution and enterprise-style overhead. We sit in the middle: senior thinking, fast delivery, and systems designed to keep paying off after launch."
              />
              <div className="premium-note rounded-[1.6rem] px-5 py-5 sm:px-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">Why this firm exists</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  We built Northline Labs for operators who need business judgment, technical range, and a partner who can stay close enough to improve the system over time.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr,1fr]">
          <div className="ambient-shell fine-border lux-surface rounded-[2rem] p-8 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Our story</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance]">Why we do this</h2>
            <div className="mt-5 space-y-4 text-base leading-8 text-slate-600">
              <p>
                Most small and medium businesses do not need more tools. They need better systems, better decisions, and someone who can connect the technical work to the business outcome.
              </p>
              <p>
                Northline Labs was created to close that gap. We combine strategy, product thinking, engineering, and modern automation so businesses can stop improvising their infrastructure and start using it as leverage.
              </p>
              <p>
                Our favorite projects are the ones where the business feels lighter within weeks: fewer manual steps, clearer reporting, better conversion paths, and a roadmap that finally makes sense.
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            {siteConfig.values.map((value) => (
              <div key={value.title} className="hover-polish signal-glow capability-card fine-border rounded-[1.75rem] p-6">
                <value.icon className="h-10 w-10 rounded-2xl bg-blue-50 p-2.5 text-blue-700" />
                <h3 className="mt-4 text-xl font-semibold text-slate-950">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="trust-panel rounded-[2rem] px-6 py-10 text-white shadow-soft sm:px-8">
            <p className="eyebrow-rule text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">By the numbers</p>
            <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-[2.7rem] sm:leading-[1.05]">
              A boutique team with a delivery model built around retained momentum.
            </h2>
            <p className="mt-5 max-w-2xl text-[1.02rem] leading-8 text-slate-300">
              Projects matter. Long-term leverage matters more.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {siteConfig.stats.map((stat) => (
                <div key={stat.label} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-semibold">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <SectionHeading
            eyebrow="Team"
            title="Small by design, senior by default."
            description="You work with people who can think strategically, build cleanly, and communicate clearly without layers of account management between you and the work."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {siteConfig.team.map((member) => (
              <div key={member.name} className="ambient-shell fine-border capability-card rounded-[1.75rem] p-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,#10223b,#2563eb)] text-xl font-semibold text-white">
                  {member.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-slate-950">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-blue-700">{member.role}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <CtaBand
          title="Need a technical partner who can actually own the outcome?"
          description="That is the entire point of Northline Labs. We do the strategic thinking, the build work, and the support layer that keeps the system compounding."
        />
      </section>
    </>
  );
}

import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import { CalendlyCard } from "@/components/blocks/calendly-card";
import { ContactForm } from "@/components/blocks/contact-form";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact",
  description: "Book a strategy call with Northline Labs to discuss software, automation, websites, and e-commerce systems for your business.",
  path: "/contact"
});

export default function ContactPage() {
  const formEndpoint = process.env.FORMSPREE_ENDPOINT;

  return (
    <>
      <section className="pb-20 pt-16">
        <Container>
          <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2rem] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr] lg:items-end">
              <SectionHeading
                eyebrow="Contact"
                title="Tell us what’s slowing the business down."
                description="If the problem is real, we’ll help you diagnose it quickly. If we are not the right fit, we’ll say that too."
              />
              <div className="premium-note rounded-[1.6rem] px-5 py-5 sm:px-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">What happens next</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  We review the constraint, identify the likely leverage point, and recommend the smartest next step instead of defaulting to a bloated build.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr]">
          <div className="space-y-6">
            <div className="ambient-shell fine-border capability-card rounded-[2rem] p-6 shadow-soft">
              <Tag className="border-[rgba(181,148,95,0.24)] bg-[rgba(181,148,95,0.08)] text-[#8e6c37]">Remote-first</Tag>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Northline Labs is based in Los Angeles and works with businesses locally and remotely.
              </p>
              <div className="mt-6 space-y-4 text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-blue-700" />
                  <span>{siteConfig.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-700" />
                  <span>{siteConfig.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-700" />
                  <span>{siteConfig.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock3 className="h-5 w-5 text-blue-700" />
                  <span>{siteConfig.responseTime}</span>
                </div>
              </div>
            </div>
            <CalendlyCard />
          </div>

          <ContactForm endpoint={formEndpoint} />
        </Container>
      </section>
    </>
  );
}

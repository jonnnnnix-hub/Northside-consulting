import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms",
  description: "Terms of use for Northline Labs.",
  path: "/terms"
});

export default function TermsPage() {
  return (
    <section className="pb-24 pt-16">
      <Container className="max-w-4xl">
        <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2rem] px-6 py-10 sm:px-8 sm:py-12">
          <SectionHeading
            eyebrow="Terms"
            title="Terms of use"
            description="These terms describe the basic conditions for using the Northline Labs website and interacting with our content."
          />
        </div>
        <div className="ambient-shell fine-border lux-surface mt-10 rounded-[2rem] p-6 shadow-soft sm:p-8">
          <div className="prose-shell">
            <p>The content on this website is provided for general informational purposes and does not create a client relationship on its own.</p>
            <p>Project work, retainers, and advisory engagements require a separate agreement that defines scope, deliverables, ownership, timing, payment, and support expectations.</p>
            <p>You may not reuse, republish, or redistribute Northline Labs content, branding, or proprietary materials without permission.</p>
            <p>We make reasonable efforts to keep website content current, but do not guarantee that all information is complete, current, or error-free.</p>
            <p>Questions about these terms can be sent to hello@northlinelabs.com.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

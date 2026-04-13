import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Northline Labs.",
  path: "/privacy"
});

export default function PrivacyPage() {
  return (
    <section className="pb-24 pt-16">
      <Container className="max-w-4xl">
        <div className="ambient-shell editorial-shell fine-border lux-surface overflow-hidden rounded-[2rem] px-6 py-10 sm:px-8 sm:py-12">
          <SectionHeading
            eyebrow="Privacy"
            title="Privacy policy"
            description="This policy explains what information Northline Labs collects, how it is used, and how to contact us with questions."
          />
        </div>
        <div className="ambient-shell fine-border lux-surface mt-10 rounded-[2rem] p-6 shadow-soft sm:p-8">
          <div className="prose-shell">
            <p>Northline Labs collects information you voluntarily submit through contact forms, lead capture forms, email, and scheduling tools.</p>
            <p>We use that information to respond to inquiries, deliver requested resources, improve the website, and support active client relationships.</p>
            <p>Analytics tools may collect aggregated behavioral data such as page views, session patterns, and referral sources to help us improve performance and marketing effectiveness.</p>
            <p>We do not sell personal information. We may use trusted third-party providers for analytics, forms, scheduling, hosting, and communications when needed to operate the business.</p>
            <p>If you would like your information updated or removed, contact hello@northlinelabs.com.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

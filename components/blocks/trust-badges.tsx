import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site";

export function TrustBadges() {
  return (
    <Container className="-mt-6">
      <div className="fine-border overflow-hidden rounded-[1.6rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(247,249,252,0.94))]">
        <div className="grid gap-0 xl:grid-cols-[0.28fr,1fr]">
          <div className="hidden border-b border-slate-200 px-6 py-6 xl:block xl:border-b-0 xl:border-r">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7542]">Trust Signals</p>
            <p className="mt-3 max-w-[14rem] text-sm leading-7 text-slate-600">
              Details that help the business feel credible before the first conversation.
            </p>
          </div>

          <div className="grid gap-0 md:grid-cols-2 md:[&>*:nth-child(-n+2)]:border-b md:[&>*:nth-child(odd)]:border-r xl:grid-cols-4 xl:[&>*]:border-b-0 xl:[&>*]:border-r xl:[&>*:last-child]:border-r-0">
            {siteConfig.trustBadges.map((badge, index) => (
              <div
                key={badge}
                className="flex min-h-24 items-center gap-4 border-b border-slate-200 px-5 py-5 last:border-b-0 md:border-b-0"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[rgba(181,148,95,0.24)] bg-[rgba(181,148,95,0.08)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8e6c37]">
                  0{index + 1}
                </span>
                <p className="text-sm font-medium leading-7 text-slate-700">{badge}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}

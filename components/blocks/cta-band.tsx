import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

type CtaBandProps = {
  title: string;
  description: string;
  className?: string;
};

export function CtaBand({ title, description, className }: CtaBandProps) {
  return (
    <Container className={className}>
      <div className="trust-panel overflow-hidden rounded-[1.9rem] px-6 py-12 text-white shadow-soft sm:px-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr,0.5fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow-rule text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">Northline Labs</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight [text-wrap:balance] sm:text-[2.7rem] sm:leading-[1.05]">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-200">{description}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Founder-led process</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Clear milestones</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Retainer-ready</span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button href="/contact" variant="secondary" className="border-white/0 bg-white text-slate-950 hover:bg-slate-100">
                Get Your Free Strategy Call
              </Button>
              <Button
                href="/case-studies"
                variant="secondary"
                className="border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                See How We Solve This
              </Button>
            </div>
          </div>
          <div className="grid gap-4">
            {[
              ["01", "Discovery in 30 minutes"],
              ["02", "Proposal with clear milestones"],
              ["03", "Retainer path built in"]
            ].map(([step, item]) => (
              <div
                key={item}
                className="rounded-[1.35rem] border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200 backdrop-blur-[2px]"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e2c58f]">{step}</p>
                <p className="mt-2">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}

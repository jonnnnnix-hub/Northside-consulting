import Link from "next/link";

import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-[#09111d] py-20 text-white">
      <Container>
        <div className="mb-10 flex flex-col gap-4 rounded-[1.35rem] border border-white/10 bg-white/5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Northline Labs Advisory Practice
          </p>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Los Angeles + Remote</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Selective engagements</span>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.25fr,0.9fr,0.95fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 font-bold text-white">
                N
              </div>
              <div>
                <p className="text-lg font-semibold">{siteConfig.name}</p>
                <p className="text-sm text-slate-300">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              Strategic software, automation, websites, and e-commerce systems for businesses that need stronger operations, sharper positioning, and a technical partner who stays in the room.
            </p>
            <div className="mt-6">
              <Button href="/contact" variant="secondary" className="border-white/0 bg-white text-slate-950 hover:bg-slate-100">
                Start Your Project
              </Button>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Navigation</p>
            <div className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-slate-200 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Contact</p>
            <div className="mt-5 space-y-3 text-sm text-slate-200">
              <p>{siteConfig.location}</p>
              <p>{siteConfig.serviceArea}</p>
              <p>{siteConfig.email}</p>
              <p>{siteConfig.phone}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {siteConfig.social.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-white/30 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <p>Built with {siteConfig.name}. © {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}

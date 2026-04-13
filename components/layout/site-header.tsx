"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const primaryNav = siteConfig.nav.filter((item) => item.href !== "/pricing" && item.href !== "/contact");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3">
      <Container
        className={cn(
          "transition duration-300",
          scrolled
            ? "fine-border lux-surface rounded-[1.85rem] py-3 backdrop-blur-xl"
            : "rounded-[1.85rem] border border-slate-200/70 bg-white/78 py-4 backdrop-blur-sm"
        )}
      >
        <div className="mb-3 hidden items-center justify-between rounded-[1.1rem] border border-[rgba(181,148,95,0.18)] bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(247,243,236,0.9))] px-4 py-2 lg:flex">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Northline Labs Advisory Desk
          </p>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <span className="rounded-full border border-[rgba(181,148,95,0.24)] bg-[rgba(181,148,95,0.08)] px-2.5 py-1 text-[#8e6c37]">
              Founder-led
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1">
              Select engagements
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-[1.1rem] border border-[rgba(181,148,95,0.4)] bg-slate-950 text-lg font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              N
            </div>
            <div>
              <p className="text-[1.05rem] font-semibold tracking-tight text-slate-950">{siteConfig.name}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Software, automation, and growth systems</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 rounded-[1.2rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(248,250,252,0.92))] p-1.5 shadow-[0_14px_30px_rgba(15,23,42,0.04)] lg:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-chip rounded-[0.95rem] border border-transparent bg-white/0 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-200 hover:bg-white hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/pricing"
              className="nav-chip rounded-[1rem] border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.04)] transition hover:border-slate-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              Pricing
            </Link>
            <Button href="/contact">Book a Free Strategy Call</Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[1rem] border border-slate-200 bg-white/90 text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open ? (
          <div className="mt-4 space-y-3 rounded-[1.6rem] border border-slate-200 bg-white p-4 lg:hidden">
            {siteConfig.nav
              .filter((item) => item.href !== "/pricing")
              .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-[0.95rem] border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/pricing"
              className="block rounded-[0.95rem] border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
              onClick={() => setOpen(false)}
            >
              Pricing
            </Link>
            <Button href="/contact" className="w-full justify-center">
              Book a Free Strategy Call
            </Button>
          </div>
        ) : null}
      </Container>
    </header>
  );
}

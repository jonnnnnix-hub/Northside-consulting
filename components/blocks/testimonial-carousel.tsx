"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const testimonials = siteConfig.testimonials;

  return (
    <Container>
      <div className="ambient-shell fine-border overflow-hidden rounded-[1.9rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(247,249,252,0.94))] p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow-rule text-xs font-semibold uppercase tracking-[0.24em] text-blue-800">Testimonials</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-[2.5rem] sm:leading-[1.08]">
              Operators trust us because the work changes how the business runs.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
              The strongest validation is when clients keep us close after launch because the work is improving the business, not just the interface.
            </p>
          </div>
          <div className="flex gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setIndex((value) => (value - 1 + testimonials.length) % testimonials.length)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((value) => (value + 1) % testimonials.length)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="trust-panel rounded-[1.6rem] p-6 text-white sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-1 text-amber-300">
                {Array.from({ length: 5 }).map((_, itemIndex) => (
                  <Star key={itemIndex} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                Client voice
              </span>
            </div>
            <p className="mt-6 text-[1.2rem] leading-8 text-slate-100 sm:text-[1.35rem] sm:leading-9">
              “{testimonials[index].quote}”
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-semibold">{testimonials[index].author}</p>
              <p className="text-sm text-slate-300">{testimonials[index].role}</p>
            </div>
          </div>

          <div className="grid gap-4">
            {testimonials.map((testimonial, itemIndex) => (
              <button
                key={testimonial.author}
                type="button"
                onClick={() => setIndex(itemIndex)}
                aria-pressed={itemIndex === index}
                className={`rounded-[1.35rem] border p-5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${
                  itemIndex === index
                    ? "border-[rgba(181,148,95,0.3)] bg-[linear-gradient(180deg,rgba(255,255,255,1),rgba(248,244,238,0.96))] shadow-[0_12px_26px_rgba(15,23,42,0.06)]"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-950">{testimonial.author}</p>
                    <p className="mt-1 text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                      itemIndex === index
                        ? "border border-[rgba(181,148,95,0.24)] bg-[rgba(181,148,95,0.08)] text-[#8e6c37]"
                        : "border border-slate-200 bg-slate-50 text-slate-500"
                    }`}
                  >
                    {itemIndex === index ? "Current" : `0${itemIndex + 1}`}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{testimonial.quote}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}

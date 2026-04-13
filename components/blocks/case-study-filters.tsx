"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Tag } from "@/components/ui/tag";

type CaseStudyCard = {
  slug: string;
  title: string;
  excerpt: string;
  industry: string;
  serviceTypes: string[];
  featuredMetric: string;
  challenge: string;
  solution: string;
};

export function CaseStudyFilters({ items }: { items: CaseStudyCard[] }) {
  const serviceTypes = useMemo(
    () => Array.from(new Set(items.flatMap((item) => item.serviceTypes))).sort(),
    [items]
  );
  const industries = useMemo(() => Array.from(new Set(items.map((item) => item.industry))).sort(), [items]);

  const [selectedService, setSelectedService] = useState("All services");
  const [selectedIndustry, setSelectedIndustry] = useState("All industries");

  const filtered = items.filter((item) => {
    const serviceMatch = selectedService === "All services" || item.serviceTypes.includes(selectedService);
    const industryMatch = selectedIndustry === "All industries" || item.industry === selectedIndustry;
    return serviceMatch && industryMatch;
  });

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[1fr,1fr]">
        <div className="fine-border rounded-[1.6rem] bg-white/90 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Service filter</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {["All services", ...serviceTypes].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSelectedService(item)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${
                  item === selectedService
                    ? "border border-slate-900/90 bg-[linear-gradient(180deg,#10223b_0%,#0b1728_100%)] text-white"
                    : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="fine-border rounded-[1.6rem] bg-white/90 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Industry filter</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {["All industries", ...industries].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSelectedIndustry(item)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${
                  item === selectedIndustry
                    ? "border border-[rgba(181,148,95,0.28)] bg-[rgba(181,148,95,0.12)] text-[#8e6c37]"
                    : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={`/case-studies/${item.slug}`}
            className="group hover-polish signal-glow capability-card fine-border rounded-[1.75rem] p-6 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-4"
          >
            <div className="flex flex-wrap gap-2">
              <Tag>{item.industry}</Tag>
              <Tag className="bg-slate-100 text-slate-700">{item.serviceTypes[0]}</Tag>
            </div>
            <h3 className="mt-5 text-2xl font-semibold text-slate-950 [text-wrap:balance]">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.excerpt}</p>
            <div className="mt-6 rounded-[1.25rem] bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Challenge</p>
              <p className="mt-2 text-sm text-slate-700">{item.challenge}</p>
            </div>
            <div className="mt-4 rounded-[1.25rem] bg-blue-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">Outcome</p>
              <p className="mt-2 font-semibold text-slate-950">{item.featuredMetric}</p>
              <p className="mt-2 text-sm text-slate-700">{item.solution}</p>
            </div>
            <p className="mt-6 text-sm font-semibold text-blue-700 transition group-hover:translate-x-1">Read case study →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

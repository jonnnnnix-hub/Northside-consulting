"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FaqList({ items }: { items: Array<{ question: string; answer: string }> }) {
  const [openItem, setOpenItem] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openItem === index;
        return (
          <div key={item.question} className="ambient-shell fine-border capability-card rounded-[1.5rem] p-5">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none"
              onClick={() => setOpenItem(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              <span className="text-base font-semibold text-slate-950">{item.question}</span>
              <ChevronDown className={`h-5 w-5 text-slate-500 transition ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen ? <p className="mt-4 text-sm leading-7 text-slate-600">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

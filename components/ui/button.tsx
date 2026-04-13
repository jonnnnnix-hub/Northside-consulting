import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "luxe-button inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2",
        variant === "primary" &&
          "border border-slate-900/90 bg-[linear-gradient(180deg,#10223b_0%,#0b1728_100%)] text-white shadow-[0_18px_35px_rgba(15,23,42,0.16)] hover:-translate-y-0.5 hover:border-blue-900 hover:bg-[linear-gradient(180deg,#14305a_0%,#0e1f36_100%)]",
        variant === "secondary" &&
          "border border-slate-300 bg-white/90 text-slate-900 shadow-[0_10px_20px_rgba(15,23,42,0.05)] hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50",
        variant === "ghost" &&
          "rounded-full border border-slate-300/80 bg-white/70 px-4 py-2.5 text-slate-700 shadow-[0_8px_18px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white hover:text-slate-950",
        className
      )}
    >
      {children}
      {variant !== "ghost" && <ArrowRight className="h-4 w-4" />}
    </Link>
  );
}

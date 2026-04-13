import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "eyebrow-rule text-xs font-semibold uppercase tracking-[0.24em] text-blue-800",
            align === "center" && "mx-auto inline-block"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-[2.7rem] sm:leading-[1.05]">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-[1.02rem] leading-8 text-slate-600",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

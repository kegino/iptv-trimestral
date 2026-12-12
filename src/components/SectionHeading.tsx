import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={cn(center ? "mx-auto max-w-2xl text-center" : "max-w-2xl")}>
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-amber-400",
            center && "justify-center",
          )}
        >
          <span className="h-px w-6 bg-primary" aria-hidden="true" />
          <span>{eyebrow}</span>
          {center && <span className="h-px w-6 bg-primary" aria-hidden="true" />}
        </div>
      )}
      <h2 className="mt-3.5 font-display text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#B8A99A] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl border transition-all duration-200 overflow-hidden",
              isOpen
                ? "border-amber-500/55 bg-[#221913] shadow-[0_14px_38px_-18px_rgba(249,115,22,0.35)]"
                : "border-amber-500/15 bg-[#19130F] hover:border-amber-500/35",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition-colors"
            >
              <span
                className={cn(
                  "font-display text-base font-semibold sm:text-lg transition-colors",
                  isOpen ? "text-amber-300" : "text-[#FAF6F0]",
                )}
              >
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-all",
                  isOpen
                    ? "border-amber-400/50 bg-primary/20 text-amber-300 rotate-180"
                    : "border-amber-500/20 text-[#B8A99A]",
                )}
                aria-hidden="true"
              >
                <ChevronDown className="size-4" />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-amber-500/10 px-6 pb-5 pt-3.5 text-sm leading-relaxed text-[#CFC0B1] sm:text-base"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

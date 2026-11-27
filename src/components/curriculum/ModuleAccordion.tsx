
"use client";

import { AnimatePresence, motion } from "motion/react";

import { ChevronDown, Clock3 } from "lucide-react";

import { ModuleDetails } from "@/components/curriculum/ModuleDetails";
import { Badge } from "@/components/ui/badge";
import {
  CATEGORY_META,
  type CurriculumModule,
  type Difficulty,
} from "@/data/curriculum";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn, formatHours, padNumber } from "@/lib/utils";

const DIFFICULTY_VARIANT: Record<
  Difficulty,
  "default" | "info" | "accent" | "danger"
> = {
  Foundational: "default",
  Intermediate: "info",
  Advanced: "accent",
  Expert: "danger",
};

const DIFFICULTY_DOT: Record<Difficulty, string> = {
  Foundational: "bg-faint",
  Intermediate: "bg-info",
  Advanced: "bg-accent",
  Expert: "bg-danger",
};

interface ModuleAccordionProps {
  module: CurriculumModule;
  isOpen: boolean;
  onToggle: (moduleNumber: number) => void;
}

export function ModuleAccordion({
  module,
  isOpen,
  onToggle,
}: ModuleAccordionProps) {
  const reduceMotion = useSafeReducedMotion();
  const number = padNumber(module.number);
  const triggerId = `module-${number}-trigger`;
  const panelId = `module-${number}-panel`;
  const category = CATEGORY_META[module.category];

  return (
    <article
      id={`module-${number}`}
      className="scroll-mt-24 border-b border-line last:border-b-0"
    >
      <h3>
        <button
          type="button"
          id={triggerId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(module.number)}
          className={cn(
            "group flex w-full items-start gap-3.5 px-4 py-4 text-left transition-colors hover:bg-white/[0.02] sm:gap-4 sm:px-5",
            isOpen && "bg-surface/40",
          )}
        >
          <span
            className={cn(
              "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] transition-colors",
              isOpen
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-line bg-surface text-muted group-hover:border-line-strong group-hover:text-ink",
            )}
          >
            {number}
          </span>

          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium leading-snug text-ink sm:text-[15px]">
              {module.title}
            </span>
            <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-faint">
                <Clock3 aria-hidden="true" className="size-3" />
                {formatHours(module.duration)}
              </span>
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
              <Badge
                variant={DIFFICULTY_VARIANT[module.difficulty]}
                size="sm"
                className="normal-case tracking-normal"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full",
                    DIFFICULTY_DOT[module.difficulty],
                  )}
                />
                {module.difficulty}
              </Badge>
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
                {category.shortLabel}
              </span>
            </span>
          </span>

          <ChevronDown
            aria-hidden="true"
            className={cn(
              "mt-1 size-4 shrink-0 text-faint transition-transform duration-200 group-hover:text-muted",
              isOpen && "rotate-180 text-accent",
            )}
          />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            initial={reduceMotion ? { height: "auto" } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { height: "auto" } : { height: 0, opacity: 0 }}
            transition={{
              height: { duration: reduceMotion ? 0 : 0.3, ease: "easeOut" },
              opacity: { duration: reduceMotion ? 0 : 0.2 },
            }}
            className="overflow-hidden"
          >
            <div className="border-t border-line/60 px-4 pb-6 pt-5 sm:px-5 sm:pl-[69px]">
              <ModuleDetails module={module} />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

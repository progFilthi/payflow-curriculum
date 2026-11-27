
"use client";

import { motion } from "motion/react";

import {
  CATEGORY_META,
  TOTAL_HOURS,
  type CurriculumModule,
} from "@/data/curriculum";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn, formatHours, padNumber } from "@/lib/utils";

interface CurriculumProgressProps {
  modules: CurriculumModule[];
  activeNumber: number | null;
  onSelect: (moduleNumber: number) => void;
}

export function CurriculumProgress({
  modules,
  activeNumber,
  onSelect,
}: CurriculumProgressProps) {
  const reduceMotion = useSafeReducedMotion();
  const activeModule = modules.find(
    (module) => module.number === activeNumber,
  );

  return (
    <div className="rounded-xl border border-line bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Learning journey
          </h3>
          <span className="font-mono text-[10px] text-faint">
            {formatHours(TOTAL_HOURS)}
          </span>
        </div>
        <p className="font-mono text-[10px] text-faint" aria-live="polite">
          {activeModule
            ? `Module ${padNumber(activeModule.number)} · ${formatHours(
                activeModule.duration,
              )} · ${activeModule.difficulty}`
            : "Select a module to inspect its outline"}
        </p>
      </div>

      <motion.div
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.4 }}
        className="mt-3 flex items-center gap-1"
      >
        {modules.map((module) => {
          const isActive = module.number === activeNumber;
          const color = CATEGORY_META[module.category].color;
          return (
            <button
              key={module.id}
              type="button"
              onClick={() => onSelect(module.number)}
              title={`Module ${padNumber(module.number)} — ${module.title} (${formatHours(module.duration)})`}
              aria-label={`Open module ${module.number}: ${module.title}, ${formatHours(module.duration)}`}
              className="group flex h-7 items-center"
              style={{ flexGrow: module.duration, flexBasis: 0 }}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-full rounded-full transition-[background-color,height] duration-200",
                  isActive && "h-2.5",
                )}
                style={{
                  backgroundColor: color,
                  opacity: isActive ? 1 : 0.32,
                }}
              />
            </button>
          );
        })}
      </motion.div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {(
            Object.entries(CATEGORY_META) as Array<
              [keyof typeof CATEGORY_META, (typeof CATEGORY_META)[keyof typeof CATEGORY_META]]
            >
          ).map(([key, meta]) => (
            <span
              key={key}
              className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-faint"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full"
                style={{ backgroundColor: meta.color }}
              />
              {meta.shortLabel}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
          <span>0h</span>
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          <span>23h</span>
        </div>
      </div>
    </div>
  );
}

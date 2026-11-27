
"use client";

import { AnimatePresence, motion } from "motion/react";

import {
  Copy,
  Minus,
  Plus,
  Rabbit,
  Scale,
  Timer,
  Waypoints,
  Webhook,
} from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { CURRICULUM } from "@/data/curriculum";
import type { EngineeringChallenge } from "@/data/challenges";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn, padNumber } from "@/lib/utils";

const ICONS = {
  duplicate: Copy,
  timeout: Timer,
  broker: Rabbit,
  ledger: Scale,
  webhook: Webhook,
  trace: Waypoints,
} as const;

export function ChallengeCard({
  challenge,
}: {
  challenge: EngineeringChallenge;
}) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useSafeReducedMotion();
  const Icon = ICONS[challenge.icon];
  const panelId = `challenge-${challenge.id}-panel`;

  return (
    <article
      className={cn(
        "flex flex-col rounded-xl border bg-card p-4 transition-colors sm:p-5",
        open ? "border-line-strong" : "border-line hover:border-line-strong",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
          Scenario {padNumber(challenge.index)}
        </span>
        <span className="flex size-7 items-center justify-center rounded border border-line bg-surface text-faint">
          <Icon aria-hidden="true" className="size-3.5" />
        </span>
      </div>

      <h3 className="mt-4 text-[15px] font-medium text-ink">
        {challenge.title}
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-muted">
        {challenge.scenario}
      </p>
      <p className="mt-3 text-[13px] font-medium leading-snug text-ink">
        {challenge.question}
      </p>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-4 flex w-full items-center justify-between gap-3 border-t border-line/70 pt-3 text-left text-[11px] text-muted transition-colors hover:text-ink"
      >
        {open ? "Hide the engineering" : "Show the engineering"}
        <span className="flex size-5 items-center justify-center rounded border border-line bg-surface text-faint">
          {open ? (
            <Minus aria-hidden="true" className="size-3" />
          ) : (
            <Plus aria-hidden="true" className="size-3" />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            initial={reduceMotion ? { height: "auto" } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { height: "auto" } : { height: 0, opacity: 0 }}
            transition={{
              height: { duration: reduceMotion ? 0 : 0.28, ease: "easeOut" },
              opacity: { duration: reduceMotion ? 0 : 0.18 },
            }}
            className="overflow-hidden"
          >
            <div className="pt-3">
              <p className="text-xs leading-relaxed text-muted">
                {challenge.resolution}
              </p>

              <div className="mt-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                  Patterns
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {challenge.patterns.map((pattern) => (
                    <li key={pattern}>
                      <Badge
                        variant="outline"
                        size="sm"
                        className="normal-case tracking-normal"
                      >
                        {pattern}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                  Solved in
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {challenge.modules.map((moduleNumber) => {
                    const curriculumModule = CURRICULUM.find(
                      (item) => item.number === moduleNumber,
                    );
                    return (
                      <li key={moduleNumber}>
                        <a
                          href={`#module-${padNumber(moduleNumber)}`}
                          title={curriculumModule?.title}
                          className="inline-flex items-center gap-1.5 rounded border border-line bg-surface px-2 py-1 font-mono text-[10px] text-muted transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          Module {padNumber(moduleNumber)}
                          <span aria-hidden="true" className="text-faint">
                            ↓
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

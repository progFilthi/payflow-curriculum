
"use client";

import { AnimatePresence, motion } from "motion/react";

import { Check, ChevronDown, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { COMPENSATION_PATHS, LIFECYCLE_STEPS } from "@/data/showcase";

const LAST_STEP = LIFECYCLE_STEPS.length - 1;

export function PaymentLifecycle() {
  const reduceMotion = useSafeReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [openPath, setOpenPath] = useState<string | null>("timeout");

  useEffect(() => {
    if (!reduceMotion) return;

    const timer = window.setTimeout(() => {
      setIndex(LAST_STEP);
      setPlaying(false);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (!playing || index >= LAST_STEP) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => Math.min(current + 1, LAST_STEP));
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  const current = LIFECYCLE_STEPS[index];
  const complete = index === LAST_STEP;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/40 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-medium text-ink">Payment lifecycle</h3>
          <Badge variant="outline" size="sm">
            State machine
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
            {String(index + 1).padStart(2, "0")} / {String(LIFECYCLE_STEPS.length).padStart(2, "0")}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="border border-line/80"
            onClick={() => {
              if (complete) {
                setIndex(0);
                setPlaying(true);
                return;
              }
              setPlaying((value) => !value);
            }}
            aria-label={
              complete ? "Replay payment lifecycle" : playing ? "Pause payment lifecycle" : "Resume payment lifecycle"
            }
          >
            {complete ? (
              <>
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Replay
              </>
            ) : playing ? (
              <>
                <Pause className="size-3.5" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="size-3.5" aria-hidden="true" />
                Resume
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid gap-px bg-line lg:grid-cols-5">
        <div className="bg-card p-5 sm:p-6 lg:col-span-3">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-[15px] h-px bg-line"
            >
              <div
                className="h-full bg-accent transition-[width] duration-500 ease-out"
                style={{ width: `${(index / LAST_STEP) * 100}%` }}
              />
            </div>

            <ol className="relative grid grid-cols-4">
            {LIFECYCLE_STEPS.map((step, stepIndex) => {
              const isComplete = stepIndex < index || (complete && stepIndex === index);
              const isActive = stepIndex === index && !complete;

              return (
                <li key={step.id} className="relative flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => {
                      setIndex(stepIndex);
                      setPlaying(false);
                    }}
                    aria-current={stepIndex === index ? "step" : undefined}
                    aria-label={`Show lifecycle state ${step.label}`}
                    className="group flex w-full flex-col items-center text-center"
                  >
                    <span
                      className={cn(
                        "relative z-10 flex size-[30px] items-center justify-center rounded-full border font-mono text-[10px] transition-colors",
                        isActive &&
                          "border-accent bg-accent/10 text-accent",
                        isComplete &&
                          "border-success/40 bg-success/10 text-success",
                        !isActive &&
                          !isComplete &&
                          "border-line bg-surface text-faint group-hover:border-line-strong group-hover:text-muted",
                      )}
                    >
                      {isComplete ? (
                        <Check className="size-3.5" aria-hidden="true" />
                      ) : (
                        <>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="pf-pulse absolute inset-0 rounded-full border border-accent/40"
                            />
                          ) : null}
                          {String(stepIndex + 1).padStart(2, "0")}
                        </>
                      )}
                    </span>
                    <span
                      className={cn(
                        "mt-3 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
                        isActive && "text-accent",
                        isComplete && "text-ink",
                        !isActive && !isComplete && "text-muted",
                      )}
                    >
                      {step.label}
                    </span>
                  </button>
                  <p className="mt-1.5 hidden max-w-[120px] text-[10px] leading-relaxed text-faint sm:block">
                    {step.description}
                  </p>
                </li>
              );
            })}
            </ol>
          </div>

          <div className="mt-6 min-h-[74px] border-t border-line pt-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -5 }}
                transition={{ duration: reduceMotion ? 0 : 0.18 }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  State {String(index + 1).padStart(2, "0")} · {current.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="bg-card p-5 sm:p-6 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Failure &amp; compensation paths
            </h4>
            <span className="font-mono text-[10px] text-faint">
              {COMPENSATION_PATHS.length}
            </span>
          </div>

          <div className="mt-3 divide-y divide-line/70 border-y border-line/70">
            {COMPENSATION_PATHS.map((path) => {
              const isOpen = openPath === path.id;
              return (
                <div key={path.id}>
                  <button
                    type="button"
                    onClick={() => setOpenPath(isOpen ? null : path.id)}
                    aria-expanded={isOpen}
                    aria-controls={`compensation-${path.id}`}
                    className="flex w-full items-center justify-between gap-3 py-3 text-left text-xs text-muted transition-colors hover:text-ink"
                  >
                    {path.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-3.5 shrink-0 text-faint transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`compensation-${path.id}`}
                        initial={reduceMotion ? { height: "auto" } : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { height: "auto" } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-4">
                          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.08em]">
                            {path.steps.map((step, stepIndex) => (
                              <span key={step} className="flex items-center gap-1.5">
                                <span className="rounded border border-line bg-surface px-1.5 py-0.5 text-muted">
                                  {step}
                                </span>
                                {stepIndex < path.steps.length - 1 ? (
                                  <span aria-hidden="true" className="text-faint">
                                    →
                                  </span>
                                ) : null}
                              </span>
                            ))}
                          </div>
                          <p className="mt-2.5 text-[11px] leading-relaxed text-faint">
                            {path.note}
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

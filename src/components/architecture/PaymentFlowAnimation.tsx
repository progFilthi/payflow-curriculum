
"use client";

import { AnimatePresence, motion } from "motion/react";

import { Check } from "lucide-react";

import { PAYMENT_FLOW } from "@/data/architecture";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface PaymentFlowPanelProps {
  status: "idle" | "playing" | "complete";
  step: number;
}

export function PaymentFlowPanel({ status, step }: PaymentFlowPanelProps) {
  const reduceMotion = useSafeReducedMotion();
  const current = PAYMENT_FLOW[step];
  const total = PAYMENT_FLOW.length;

  return (
    <div className="flex flex-col gap-3 border-b border-line bg-surface/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 font-mono text-[9px] uppercase leading-5 tracking-[0.16em] text-faint">
          Payment
          <br />
          flow
        </span>

        <div className="min-w-0" aria-live="off">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${status}-${step}`}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
            >
              {status === "idle" ? (
                <>
                  <p className="text-xs font-medium text-ink">
                    Trace a sample authorization
                  </p>
                  <p className="mt-0.5 text-[11px] text-faint">
                    Eight hops, from the gateway to the merchant notification.
                  </p>
                </>
              ) : status === "playing" ? (
                <>
                  <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink">
                    <span className="font-mono text-[10px] text-accent">
                      {String(step + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>
                    {current.title}
                  </p>
                  <p className="mt-0.5 max-w-xl text-[11px] leading-relaxed text-faint">
                    {current.detail}
                  </p>
                </>
              ) : (
                <>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-success">
                    <Check aria-hidden="true" className="size-3.5" />
                    Flow complete
                  </p>
                  <p className="mt-0.5 max-w-xl text-[11px] leading-relaxed text-faint">
                    Authorized, verified, posted and notified. Every hop is
                    correlated by one trace ID.
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="flex shrink-0 items-center gap-1 self-start sm:self-center"
      >
        {PAYMENT_FLOW.map((flowStep, index) => {
          const done =
            status === "complete" ||
            (status === "playing" && index < step);
          const active = status === "playing" && index === step;
          return (
            <span
              key={flowStep.nodeId}
              className={cn(
                "h-1 w-4 rounded-full transition-colors",
                active && "bg-accent",
                done && "bg-accent/50",
                !active && !done && "bg-line-strong",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

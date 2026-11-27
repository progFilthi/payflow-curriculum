
"use client";

import { motion } from "motion/react";

import { Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { ArchitectureLegend } from "@/components/architecture/ArchitectureLegend";
import { MobileArchitecture } from "@/components/architecture/MobileArchitecture";
import { PaymentFlowPanel } from "@/components/architecture/PaymentFlowAnimation";
import { ServiceDetails } from "@/components/architecture/ServiceDetails";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ARCHITECTURE_NODES,
  PAYMENT_FLOW,
} from "@/data/architecture";
import {
  FLOW_STEP_MS,
  getArchitectureNode,
} from "@/lib/architecture";
import { useSafeReducedMotion } from "@/lib/motion";

type FlowState = {
  status: "idle" | "playing" | "complete";
  step: number;
  token: number;
};

const INITIAL_FLOW: FlowState = { status: "idle", step: 0, token: 0 };

export function ArchitectureExplorer() {
  const [selectedId, setSelectedId] = useState("payment-service");
  const [flow, setFlow] = useState<FlowState>(INITIAL_FLOW);
  const reduceMotion = useSafeReducedMotion();
  const timers = useRef<number[]>([]);

  const selectedNode =
    getArchitectureNode(selectedId) ?? ARCHITECTURE_NODES[0];

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current = [];
    };
  }, []);

  function clearTimers() {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }

  function playFlow() {
    clearTimers();
    const token = flow.token + 1;

    if (reduceMotion) {
      setFlow({
        status: "complete",
        step: PAYMENT_FLOW.length - 1,
        token,
      });
      return;
    }

    setFlow({ status: "playing", step: 0, token });

    PAYMENT_FLOW.forEach((_, index) => {
      if (index === 0) return;
      timers.current.push(
        window.setTimeout(() => {
          setFlow((current) =>
            current.token === token ? { ...current, step: index } : current,
          );
        }, index * FLOW_STEP_MS),
      );
    });

    timers.current.push(
      window.setTimeout(
        () => {
          setFlow((current) =>
            current.token === token
              ? { ...current, status: "complete" }
              : current,
          );
        },
        (PAYMENT_FLOW.length - 1) * FLOW_STEP_MS + 500,
      ),
    );
  }

  const activeNodeId =
    flow.status === "playing"
      ? (PAYMENT_FLOW[flow.step]?.nodeId ?? null)
      : null;

  const visitedNodeIds =
    flow.status === "playing"
      ? PAYMENT_FLOW.slice(0, flow.step).map((step) => step.nodeId)
      : flow.status === "complete"
        ? PAYMENT_FLOW.map((step) => step.nodeId)
        : [];

  const playLabel =
    flow.status === "playing"
      ? "Restart payment flow"
      : flow.status === "complete"
        ? "Replay payment flow"
        : "Play payment flow";

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-b border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Interactive architecture"
            headingId="architecture-heading"
            title="Twelve services. One payment."
            description="Follow a request from the edge to the ledger. Select any component to see what it owns, how it communicates and which dependencies it can fail with."
          >
            <Badge variant="outline" size="md">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-info" />
              12 services · 8 platform components
            </Badge>
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.06} className="mt-10">
          <div className="overflow-hidden rounded-xl border border-line bg-card">
            <div className="flex flex-col gap-3 border-b border-line bg-surface/40 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-sm font-medium text-ink">
                    Service topology
                  </h3>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                    click a node to inspect
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-faint">
                  Synchronous calls, asynchronous events and telemetry share one
                  map.
                </p>
              </div>
              <Button
                variant="primary"
                size="md"
                onClick={playFlow}
                className="w-full sm:w-auto"
              >
                {flow.status === "playing" ? (
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                ) : (
                  <Play className="size-3.5" aria-hidden="true" />
                )}
                {playLabel}
              </Button>
            </div>

            <div className="border-b border-line px-4 py-2.5 sm:px-5">
              <ArchitectureLegend />
            </div>

            <PaymentFlowPanel status={flow.status} step={flow.step} />

            <div className="relative hidden border-b border-line bg-[#0b0b0e] p-3 xl:block">
              <div
                aria-hidden="true"
                className="pf-dots pointer-events-none absolute inset-0 opacity-40"
              />
              <div className="relative">
                <ArchitectureDiagram
                  selectedId={selectedId}
                  activeNodeId={activeNodeId}
                  visitedNodeIds={visitedNodeIds}
                  flowStatus={flow.status}
                  flowToken={flow.token}
                  onSelect={setSelectedId}
                />
              </div>
            </div>

            <div className="border-b border-line p-4 sm:p-5 xl:hidden">
              <p className="mb-4 text-[11px] text-faint">
                Simplified vertical view. Tap a component to inspect its
                contracts, data ownership and dependencies.
              </p>
              <MobileArchitecture
                initialId={selectedId}
                activeNodeId={activeNodeId}
                visitedNodeIds={visitedNodeIds}
              />
            </div>

            <div className="hidden p-4 sm:p-5 xl:block">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                  Selected component
                </h4>
                <motion.span
                  key={selectedNode.id}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint"
                >
                  {selectedNode.name}
                </motion.span>
              </div>
              <motion.div
                key={selectedNode.id}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.22 }}
              >
                <ServiceDetails node={selectedNode} onSelect={setSelectedId} />
              </motion.div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

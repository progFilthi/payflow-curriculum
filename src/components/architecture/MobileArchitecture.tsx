
"use client";

import { AnimatePresence, motion } from "motion/react";

import {
  ChevronDown,
  Database,
  Globe2,
  Server,
} from "lucide-react";
import { useState } from "react";

import { ServiceDetails } from "@/components/architecture/ServiceDetails";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  ARCHITECTURE_GROUPS,
  ARCHITECTURE_NODES,
} from "@/data/architecture";

interface MobileArchitectureProps {
  initialId: string;
  activeNodeId: string | null;
  visitedNodeIds: string[];
}

const KIND_ICON = {
  service: Server,
  infrastructure: Database,
  external: Globe2,
} as const;

export function MobileArchitecture({
  initialId,
  activeNodeId,
  visitedNodeIds,
}: MobileArchitectureProps) {
  const [openId, setOpenId] = useState<string | null>(initialId);
  const reduceMotion = useSafeReducedMotion();

  return (
    <div className="space-y-6">
      {ARCHITECTURE_GROUPS.map((group) => {
        const nodes = ARCHITECTURE_NODES.filter(
          (node) => node.group === group.id,
        );
        if (nodes.length === 0) return null;

        return (
          <section key={group.id} aria-label={group.label}>
            <div className="flex items-baseline justify-between gap-3">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {group.label}
              </h4>
              <span className="font-mono text-[9px] text-faint">
                {String(nodes.length).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-faint">{group.description}</p>

            <div className="mt-2.5 overflow-hidden rounded-lg border border-line bg-card">
              {nodes.map((node) => {
                const isOpen = openId === node.id;
                const isActive = activeNodeId === node.id;
                const isVisited = visitedNodeIds.includes(node.id);
                const Icon = KIND_ICON[node.kind];

                return (
                  <div
                    key={node.id}
                    className={cn(
                      "border-b border-line/70 last:border-b-0",
                      isActive && "bg-accent/[0.04]",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : node.id)}
                      aria-expanded={isOpen}
                      aria-controls={`mobile-${node.id}`}
                      className="flex w-full items-center gap-3 px-3.5 py-3 text-left transition-colors hover:bg-white/[0.02]"
                    >
                      <span
                        className={cn(
                          "flex size-7 shrink-0 items-center justify-center rounded border",
                          isActive
                            ? "border-accent/50 bg-accent/10 text-accent"
                            : "border-line bg-surface text-muted",
                        )}
                      >
                        <Icon aria-hidden="true" className="size-3.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-[13px] text-ink">
                            {node.name}
                          </span>
                          {isActive ? (
                            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-accent">
                              in flow
                            </span>
                          ) : isVisited ? (
                            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-accent/60">
                              visited
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-faint">
                          {node.tagline}
                        </span>
                      </span>
                      <span className="hidden font-mono text-[9px] text-faint min-[420px]:inline">
                        {node.port}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-4 shrink-0 text-faint transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`mobile-${node.id}`}
                          initial={
                            reduceMotion
                              ? { height: "auto" }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            reduceMotion
                              ? { height: "auto" }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: reduceMotion ? 0 : 0.25,
                            ease: "easeOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-line/70">
                            <ServiceDetails
                              node={node}
                              embedded
                              onSelect={(id) => setOpenId(id)}
                            />
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

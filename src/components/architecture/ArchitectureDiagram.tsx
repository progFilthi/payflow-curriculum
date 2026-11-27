
"use client";

import { animate, motion } from "motion/react";

import { useEffect, useRef } from "react";

import { ServiceNode } from "@/components/architecture/ServiceNode";
import {
  ARCHITECTURE_CONNECTIONS,
  ARCHITECTURE_NODES,
  CONNECTION_META,
  PAYMENT_FLOW,
  type ConnectionType,
} from "@/data/architecture";
import {
  FLOW_TRAIL_SECONDS,
  connectionPath,
  nodeById,
  paymentFlowPath,
} from "@/lib/architecture";
import { useSafeReducedMotion } from "@/lib/motion";

const TYPE_ORDER: ConnectionType[] = ["data", "observability", "sync", "async"];

interface ArchitectureDiagramProps {
  selectedId: string;
  activeNodeId: string | null;
  visitedNodeIds: string[];
  flowStatus: "idle" | "playing" | "complete";
  flowToken: number;
  onSelect: (id: string) => void;
}

export function ArchitectureDiagram({
  selectedId,
  activeNodeId,
  visitedNodeIds,
  flowStatus,
  flowToken,
  onSelect,
}: ArchitectureDiagramProps) {
  const reduceMotion = useSafeReducedMotion();
  const trailRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const haloRef = useRef<SVGCircleElement>(null);

  const trail = paymentFlowPath();
  const firstStepNode = nodeById.get(PAYMENT_FLOW[0].nodeId);

  useEffect(() => {
    if (flowStatus !== "playing" || reduceMotion) return;

    const path = trailRef.current;
    const dot = dotRef.current;
    const halo = haloRef.current;
    if (!path || !dot) return;

    const totalLength = path.getTotalLength();
    const start = path.getPointAtLength(0);
    dot.setAttribute("cx", String(start.x));
    dot.setAttribute("cy", String(start.y));
    halo?.setAttribute("cx", String(start.x));
    halo?.setAttribute("cy", String(start.y));

    const controls = animate(0, 1, {
      duration: FLOW_TRAIL_SECONDS,
      ease: "linear",
      onUpdate: (value) => {
        const point = path.getPointAtLength(totalLength * value);
        dot.setAttribute("cx", String(point.x));
        dot.setAttribute("cy", String(point.y));
        halo?.setAttribute("cx", String(point.x));
        halo?.setAttribute("cy", String(point.y));
      },
    });

    return () => controls.stop();
  }, [flowStatus, flowToken, reduceMotion]);

  const connections = [...ARCHITECTURE_CONNECTIONS].sort(
    (a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type),
  );

  return (
    <svg
      viewBox="0 0 1320 880"
      role="group"
      aria-label="PayFlow microservice architecture. Use Tab to move between components and Enter to inspect one."
      className="h-auto w-full select-none"
    >
      <text
        x="40"
        y="30"
        fontSize="9"
        letterSpacing="0.18em"
        fontFamily="var(--font-geist-mono), monospace"
        fill="#52525b"
      >
        SERVICE PLANE
      </text>
      <text
        x="40"
        y="610"
        fontSize="9"
        letterSpacing="0.18em"
        fontFamily="var(--font-geist-mono), monospace"
        fill="#52525b"
      >
        DATA &amp; TELEMETRY PLANE
      </text>

      <g>
        {connections.map((connection, index) => {
          const from = nodeById.get(connection.from);
          const to = nodeById.get(connection.to);
          if (!from || !to) return null;

          const meta = CONNECTION_META[connection.type];
          const isSync = connection.type === "sync";
          const opacity =
            connection.type === "data"
              ? 0.45
              : connection.type === "observability"
                ? 0.6
                : 0.8;

          return (
            <motion.path
              key={connection.id}
              d={connectionPath(from, to)}
              fill="none"
              stroke={meta.color}
              strokeWidth={connection.type === "data" ? 1 : 1.4}
              strokeDasharray={meta.dash}
              strokeLinecap={
                connection.type === "observability" ? "round" : "butt"
              }
              initial={
                reduceMotion
                  ? { opacity }
                  : { opacity: 0, pathLength: isSync ? 0 : 1 }
              }
              whileInView={{ opacity, pathLength: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: reduceMotion ? 0 : isSync ? 0.9 : 0.45,
                delay: reduceMotion ? 0 : Math.min(index * 0.012, 0.3),
                ease: "easeOut",
              }}
            >
              <title>{`${from.name} → ${to.name}: ${connection.label} (${meta.label})`}</title>
            </motion.path>
          );
        })}
      </g>

      {flowToken > 0 ? (
        <motion.path
          key={flowToken}
          ref={trailRef}
          d={trail}
          fill="none"
          stroke="#f59e0b"
          strokeWidth={2}
          strokeLinecap="round"
          initial={
            reduceMotion ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0.9 }
          }
          animate={{ pathLength: 1 }}
          transition={{
            duration: reduceMotion ? 0 : FLOW_TRAIL_SECONDS,
            ease: "linear",
          }}
        />
      ) : null}

      {flowStatus === "playing" && !reduceMotion ? (
        <g aria-hidden="true">
          <circle ref={haloRef} r="12" fill="#f59e0b" fillOpacity="0.14" />
          <circle
            ref={dotRef}
            r="4"
            fill="#f59e0b"
            stroke="#09090b"
            strokeWidth="1.5"
          />
        </g>
      ) : null}

      <g>
        {ARCHITECTURE_NODES.map((node) => (
          <ServiceNode
            key={node.id}
            node={node}
            selected={selectedId === node.id}
            active={activeNodeId === node.id}
            visited={visitedNodeIds.includes(node.id)}
            onSelect={onSelect}
          />
        ))}
      </g>

      {firstStepNode ? (
        <text
          x={firstStepNode.x}
          y={firstStepNode.y + firstStepNode.height / 2 + 16}
          textAnchor="middle"
          fontSize="8"
          letterSpacing="0.14em"
          fontFamily="var(--font-geist-mono), monospace"
          fill="#52525b"
        >
          PAYMENT FLOW STARTS HERE
        </text>
      ) : null}
    </svg>
  );
}

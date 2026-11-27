"use client";

import { cn } from "@/lib/utils";
import type { ArchitectureNode } from "@/data/architecture";

interface ServiceNodeProps {
  node: ArchitectureNode;
  selected: boolean;
  active: boolean;
  visited: boolean;
  onSelect: (id: string) => void;
}

export function ServiceNode({
  node,
  selected,
  active,
  visited,
  onSelect,
}: ServiceNodeProps) {
  const highlighted = selected || active;
  const isInfra = node.kind === "infrastructure";
  const isExternal = node.kind === "external";
  const nameSize = isInfra ? 11 : isExternal ? 11 : 12.5;
  const tagSize = isInfra ? 7.5 : 8;

  return (
    <g
      transform={`translate(${node.x} ${node.y})`}
      role="button"
      tabIndex={0}
      aria-label={`${node.name}. ${node.tagline}. Show details`}
      aria-pressed={selected}
      className="arch-node group cursor-pointer"
      onClick={() => onSelect(node.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(node.id);
        }
      }}
    >
      <title>{`${node.name} — ${node.tagline}`}</title>
      <rect
        className={cn(
          "arch-node-box fill-card transition-colors duration-200",
          highlighted
            ? "stroke-accent"
            : visited
              ? "stroke-accent/40"
              : "stroke-line group-hover:stroke-line-strong",
        )}
        x={-node.width / 2}
        y={-node.height / 2}
        width={node.width}
        height={node.height}
        rx={isInfra ? 7 : 9}
        strokeWidth={highlighted ? 1.6 : 1}
        strokeDasharray={isExternal ? "4 4" : undefined}
      />

      {highlighted ? (
        <rect
          aria-hidden="true"
          x={-node.width / 2 + 0.5}
          y={-node.height / 2 + 12}
          width={2.5}
          height={node.height - 24}
          rx={1.25}
          fill="#f59e0b"
        />
      ) : null}

      <text
        textAnchor="middle"
        y={isInfra ? -2 : -3}
        fontSize={nameSize}
        fontWeight={500}
        letterSpacing="-0.01em"
        className={highlighted ? "fill-ink" : "fill-ink/90"}
      >
        {node.diagramLabel}
      </text>

      <text
        textAnchor="middle"
        y={isInfra ? 13 : 14}
        fontSize={tagSize}
        letterSpacing="0.1em"
        fontFamily="var(--font-geist-mono), monospace"
        className={highlighted ? "fill-accent" : "fill-faint"}
      >
        {node.kind === "infrastructure"
          ? `INFRA · ${node.port}`
          : node.kind === "external"
            ? "EXTERNAL · SANDBOX"
            : `SERVICE · ${node.port}`}
      </text>
    </g>
  );
}

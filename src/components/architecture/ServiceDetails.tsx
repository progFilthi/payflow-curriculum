"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Database,
  Globe2,
  Server,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  ARCHITECTURE_GROUPS,
  type ArchitectureNode,
} from "@/data/architecture";
import { getNodeRelations } from "@/lib/architecture";

interface ServiceDetailsProps {
  node: ArchitectureNode;
  onSelect: (id: string) => void;
  embedded?: boolean;
  className?: string;
}

const KIND_META = {
  service: { label: "Service", Icon: Server },
  infrastructure: { label: "Infrastructure", Icon: Database },
  external: { label: "External", Icon: Globe2 },
} as const;

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
      {children}
    </p>
  );
}

export function ServiceDetails({
  node,
  onSelect,
  embedded = false,
  className,
}: ServiceDetailsProps) {
  const { upstream, downstream } = getNodeRelations(node.id);
  const { Icon, label } = KIND_META[node.kind];
  const groupLabel =
    ARCHITECTURE_GROUPS.find((group) => group.id === node.group)?.label ??
    "Component";

  return (
    <div
      className={cn(
        "bg-card",
        !embedded && "rounded-xl border border-line",
        className,
      )}
    >
      {embedded ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/70 px-4 py-2.5 sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" size="sm">
              {label}
            </Badge>
            {node.port ? (
              <span className="font-mono text-[10px] text-faint">
                :{node.port}
              </span>
            ) : null}
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
            {groupLabel}
          </span>
        </div>
      ) : (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-accent">
              <Icon aria-hidden="true" className="size-4" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-medium text-ink">{node.name}</h3>
                <Badge variant="outline" size="sm">
                  {label}
                </Badge>
                {node.port ? (
                  <span className="font-mono text-[10px] text-faint">
                    :{node.port}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-[11px] text-faint">{node.tagline}</p>
            </div>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
            {groupLabel}
          </span>
        </div>
      )}

      <div className="space-y-5 px-4 py-4 sm:px-5">
        <div>
          <Label>Responsibility</Label>
          <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-muted">
            {node.responsibility}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Communication</Label>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {node.communication}
            </p>
          </div>
          <div>
            <Label>Owned data store</Label>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {node.dataStore}
            </p>
          </div>
        </div>

        <div>
          <Label>Technologies</Label>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {node.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded border border-line bg-surface px-2 py-1 font-mono text-[10px] text-muted"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-5 border-t border-line px-4 py-4 sm:grid-cols-2 sm:px-5">
        <DependencyList
          title="Upstream dependencies"
          hint="Calls or publishes into this component"
          icon={<ArrowDownLeft aria-hidden="true" className="size-3" />}
          nodes={upstream}
          onSelect={onSelect}
        />
        <DependencyList
          title="Downstream dependencies"
          hint="Called or notified by this component"
          icon={<ArrowUpRight aria-hidden="true" className="size-3" />}
          nodes={downstream}
          onSelect={onSelect}
        />
      </div>
    </div>
  );
}

function DependencyList({
  title,
  hint,
  icon,
  nodes,
  onSelect,
}: {
  title: string;
  hint: string;
  icon: React.ReactNode;
  nodes: ArchitectureNode[];
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <span className="text-faint">{icon}</span>
        <Label>{title}</Label>
        <span className="font-mono text-[9px] text-faint">({nodes.length})</span>
      </div>
      <p className="mt-1 text-[10px] text-faint">{hint}</p>
      {nodes.length > 0 ? (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {nodes.map((dependency) => (
            <li key={dependency.id}>
              <button
                type="button"
                onClick={() => onSelect(dependency.id)}
                className="rounded border border-line bg-surface px-2 py-1 text-left text-[10px] text-muted transition-colors hover:border-accent/40 hover:text-ink"
              >
                {dependency.name}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[10px] text-faint">
          No direct connections in this view.
        </p>
      )}
    </div>
  );
}

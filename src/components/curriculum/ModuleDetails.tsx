import { CheckCircle2, Code2, PackageCheck } from "lucide-react";

import type { CurriculumModule } from "@/data/curriculum";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
      {children}
    </p>
  );
}

export function ModuleDetails({ module }: { module: CurriculumModule }) {
  return (
    <div className="max-w-4xl">
      <p className="text-sm leading-relaxed text-muted">{module.summary}</p>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <div>
          <Label>Learning objectives</Label>
          <ul className="mt-2.5 space-y-2.5">
            {module.objectives.map((objective) => (
              <li
                key={objective}
                className="flex gap-2 text-xs leading-relaxed text-muted"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-success"
                />
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Label>Topics covered</Label>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {module.topics.map((topic) => (
              <li
                key={topic}
                className="rounded border border-line bg-surface px-2 py-1 text-[10px] leading-snug text-muted"
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 grid gap-5 border-t border-line/80 pt-4 md:grid-cols-2">
        <div className="flex gap-3">
          <Code2
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-info"
          />
          <div>
            <Label>Practical implementation</Label>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {module.implementation}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <PackageCheck
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-accent"
          />
          <div>
            <Label>Expected deliverable</Label>
            <p className="mt-1.5 text-xs leading-relaxed text-ink">
              {module.deliverable}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

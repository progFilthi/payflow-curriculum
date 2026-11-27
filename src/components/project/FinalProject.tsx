import { Check, GitBranch } from "lucide-react";

import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import {
  PORTFOLIO_BULLETS,
  PROJECT_FEATURES,
  PROJECT_NOTE,
  REPOSITORY_TREE,
} from "@/data/project";
import { padNumber } from "@/lib/utils";

export function FinalProject() {
  return (
    <section
      id="final-project"
      aria-labelledby="final-project-heading"
      className="border-b border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Final project"
            headingId="final-project-heading"
            title="One portfolio project, engineered end to end."
            description="Not a collection of disconnected exercises. A single platform you can run locally, explain in an interview and extend without rewriting the foundations."
          >
            <Badge variant="success" size="md">
              Portfolio ready
            </Badge>
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.04} className="mt-10">
          <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-5">
            {PROJECT_FEATURES.map((feature, index) => (
              <div key={feature.title} className="bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] text-faint">
                    {padNumber(index + 1)}
                  </span>
                  <Check
                    aria-hidden="true"
                    className="size-3.5 text-success"
                  />
                </div>
                <h3 className="mt-3 text-[13px] font-medium text-ink">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.06}>
            <div className="flex h-full flex-col rounded-xl border border-line bg-card p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-md border border-line bg-surface text-accent">
                  <GitBranch aria-hidden="true" className="size-4" />
                </span>
                <h3 className="text-sm font-medium text-ink">
                  Portfolio narrative
                </h3>
              </div>

              <p className="mt-4 text-[13px] leading-relaxed text-muted">
                You finish with a payment platform you can demo locally and
                defend technically. The value is not the feature list — it is
                being able to explain why each boundary, retry and ledger entry
                exists.
              </p>

              <ul className="mt-4 space-y-2.5">
                {PORTFOLIO_BULLETS.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-2.5 text-xs leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1 shrink-0 rounded-full bg-accent"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-auto border-t border-line/70 pt-4 text-[11px] leading-relaxed text-faint">
                The course does not host a demo instance. You deploy PayFlow
                yourself in Module 15, and the repository is yours to keep.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface/40 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-muted">
                    payflow
                    <span className="text-line-strong"> / </span>
                    repository
                  </span>
                </div>
                <Badge variant="outline" size="sm">
                  Illustrative structure
                </Badge>
              </div>

              <div className="flex-1 overflow-x-auto p-4">
                <pre className="font-mono text-[11px] leading-[1.75] text-muted">
                  {REPOSITORY_TREE}
                </pre>
              </div>

              <p className="border-t border-line/70 px-4 py-3 text-[10px] leading-relaxed text-faint">
                {PROJECT_NOTE}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

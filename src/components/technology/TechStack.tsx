import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { TECHNOLOGY_GROUPS } from "@/data/technologies";
import { padNumber } from "@/lib/utils";

export function TechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="border-b border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Technology stack"
            headingId="tech-stack-heading"
            title="The tools are ordinary. The engineering is not."
            description="No exotic stack to learn. The course goes deep on how familiar Java tools behave when they are distributed, concurrent and allowed to fail."
          >
            <Badge variant="outline" size="md">
              5 categories · 28 tools
            </Badge>
          </SectionHeading>
        </Reveal>

        <div className="mt-12 border-t border-line">
          {TECHNOLOGY_GROUPS.map((group, groupIndex) => (
            <Reveal
              key={group.id}
              delay={Math.min(groupIndex * 0.04, 0.2)}
              className="border-b border-line"
            >
              <div className="grid gap-6 py-8 lg:grid-cols-[240px_1fr] lg:gap-10 lg:py-10">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-accent">
                      {padNumber(groupIndex + 1)}
                    </span>
                    <h3 className="text-base font-medium text-ink">
                      {group.label}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-faint">
                    {group.summary}
                  </p>
                  <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                    {group.technologies.length} tools
                  </p>
                </div>

                <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
                  {group.technologies.map((technology) => (
                    <li key={technology.name} className="group">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="size-1 rounded-full bg-line-strong transition-colors group-hover:bg-accent"
                        />
                        <p className="text-sm text-ink">{technology.name}</p>
                      </div>
                      <p className="mt-1 pl-3 text-xs leading-relaxed text-muted">
                        {technology.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

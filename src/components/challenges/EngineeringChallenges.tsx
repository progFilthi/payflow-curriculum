import { ChallengeCard } from "@/components/challenges/ChallengeCard";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { CHALLENGES } from "@/data/challenges";

export function EngineeringChallenges() {
  return (
    <section
      id="challenges"
      aria-labelledby="challenges-heading"
      className="border-b border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Engineering challenges"
            headingId="challenges-heading"
            title="Real Problems. Real Engineering."
            description="Distributed payment systems fail in ways tutorials never show. Each scenario below is a real design decision you will implement, defend and test during the course."
          >
            <Badge variant="outline" size="md">
              6 scenarios · 15 modules
            </Badge>
          </SectionHeading>
        </Reveal>

        <div className="mt-10 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {CHALLENGES.map((challenge, index) => (
            <Reveal
              key={challenge.id}
              delay={Math.min(index * 0.04, 0.2)}
              className="h-full"
            >
              <ChallengeCard challenge={challenge} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
            Each scenario links to the module where the pattern is implemented.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

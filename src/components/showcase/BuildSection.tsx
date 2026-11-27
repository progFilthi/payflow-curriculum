import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PaymentDashboard } from "@/components/showcase/PaymentDashboard";
import { PaymentLifecycle } from "@/components/showcase/PaymentLifecycle";
import { PLATFORM_SPECS } from "@/data/showcase";

export function BuildSection() {
  return (
    <section
      id="build"
      aria-labelledby="build-heading"
      className="border-b border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="What you will build"
            headingId="build-heading"
            title="A payment platform that behaves like production."
            description="PayFlow is a distributed payment orchestration platform. Merchants onboard, payments move through a persistent saga, money lands in a double-entry ledger, and every hop is observable. The console below is an illustrative preview built from the same domain model you implement in the course."
          />
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
            {PLATFORM_SPECS.map((spec) => (
              <div key={spec.label} className="bg-surface/50 p-4">
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                  {spec.label}
                </dt>
                <dd className="mt-1.5 text-[11px] leading-snug text-muted">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.08} className="mt-6">
          <PaymentDashboard />
        </Reveal>

        <Reveal delay={0.1} className="mt-6">
          <PaymentLifecycle />
        </Reveal>
      </Container>
    </section>
  );
}

import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface px-5 py-14 text-center sm:px-10 sm:py-20">
            <div
              aria-hidden="true"
              className="pf-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000,transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,rgba(245,158,11,0.08),transparent_70%)]"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 font-mono text-xs text-faint"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 font-mono text-xs text-faint"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 font-mono text-xs text-faint"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 font-mono text-xs text-faint"
            >
              +
            </span>

            <div className="relative mx-auto max-w-3xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                The next step
              </p>
              <h2
                id="cta-heading"
                className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[52px]"
              >
                Don’t Just Learn Spring Boot. Learn How to Engineer Distributed
                Systems.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted">
                23 hours of hands-on engineering. One complex payment platform.
                A complete journey through modern Java backend development.
              </p>

              <div className="mt-8 flex flex-col items-center gap-5">
                <a
                  href="#curriculum"
                  className={cn(buttonVariants({ size: "lg" }), "inline-flex")}
                >
                  Explore the Full Curriculum
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>

                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  <span
                    aria-hidden="true"
                    className="pf-pulse size-1.5 rounded-full bg-accent"
                  />
                  Course preparation in progress
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

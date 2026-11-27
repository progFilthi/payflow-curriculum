
"use client";

import { motion } from "motion/react";

import { ArrowRight, Network } from "lucide-react";

import { Container } from "@/components/shared/Container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSafeReducedMotion } from "@/lib/motion";

const STATS = [
  { value: "23", suffix: "h", label: "Hours of instruction" },
  { value: "15", suffix: "", label: "Structured modules" },
  { value: "12", suffix: "", label: "Deployable services" },
  { value: "01", suffix: "", label: "Portfolio project" },
];

function NetworkBackground() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 620 460"
      fill="none"
      className="h-full w-full"
    >
      <g stroke="#3f3f46" strokeWidth="1">
        <path d="M80 80 L240 160 L420 120 L520 260" />
        <path d="M240 160 L330 300 L180 360 L60 260 L80 80" />
        <path d="M330 300 L520 260" />
        <path d="M420 120 L330 300" />
      </g>
      <g stroke="#f59e0b" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 6">
        <path d="M240 160 L420 120" />
        <path d="M180 360 L330 300" />
      </g>
      {[
        { x: 80, y: 80, label: "gateway" },
        { x: 240, y: 160, label: "payment" },
        { x: 420, y: 120, label: "saga" },
        { x: 520, y: 260, label: "provider" },
        { x: 330, y: 300, label: "ledger" },
        { x: 180, y: 360, label: "webhook" },
        { x: 60, y: 260, label: "redis" },
      ].map((node) => (
        <g key={node.label}>
          <circle
            cx={node.x}
            cy={node.y}
            r="14"
            fill="#0b0b0e"
            stroke="#3f3f46"
          />
          <circle cx={node.x} cy={node.y} r="2.5" fill="#71717a" />
          <text
            x={node.x + 22}
            y={node.y + 3.5}
            fill="#71717a"
            fontSize="10"
            fontFamily="var(--font-geist-mono), monospace"
            letterSpacing="0.06em"
          >
            {node.label}
          </text>
        </g>
      ))}
      <circle cx="520" cy="260" r="3" fill="#f59e0b" fillOpacity="0.7" />
    </svg>
  );
}

export function HeroSection() {
  const reduceMotion = useSafeReducedMotion();

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.6,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="pf-grid pf-grid-fade absolute inset-0 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_-10%,rgba(245,158,11,0.09),transparent_70%)]" />
        <div className="absolute -top-12 right-[-6%] hidden h-[520px] w-[640px] opacity-[0.55] lg:block">
          <NetworkBackground />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-canvas to-transparent" />
      </div>

      <Container className="relative">
        <div className="max-w-4xl pb-14 pt-16 sm:pt-20 lg:pb-16 lg:pt-28">
          <motion.div {...rise(0)}>
            <Badge variant="outline" size="lg" className="max-w-full bg-canvas/60">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-accent"
              />
              <span className="sm:hidden">Spring Boot &amp; Spring Cloud</span>
              <span className="hidden sm:inline">
                Advanced Spring Boot &amp; Spring Cloud masterclass
              </span>
            </Badge>
          </motion.div>

          <motion.h1
            id="hero-heading"
            {...rise(0.08)}
            className="mt-7 text-[40px] font-semibold leading-[1.03] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[72px]"
          >
            Build a Real Payment System.
            <span className="mt-2 block text-muted">
              Understand What Happens Behind Every Transaction.
            </span>
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Go beyond basic Spring Boot APIs. Build a distributed payment
            platform with microservices, Saga orchestration, idempotency,
            RabbitMQ, financial ledgers and production-grade observability.
          </motion.p>

          <motion.div
            {...rise(0.24)}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              size="lg"
              onClick={() =>
                document
                  .getElementById("curriculum")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              Explore the Curriculum
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() =>
                document
                  .getElementById("architecture")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              <Network className="size-4" aria-hidden="true" />
              Explore the Architecture
            </Button>
          </motion.div>
        </div>

        <motion.dl
          {...rise(0.34)}
          className="grid grid-cols-2 border-t border-line md:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-line/70 py-6 pr-4 md:border-b-0 md:border-r md:border-line/70 md:py-7 md:pl-6 md:first:pl-0 md:last:border-r-0"
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                {stat.label}
              </dt>
              <dd className="mt-2 font-mono text-3xl tracking-tight text-ink sm:text-[32px]">
                {stat.value}
                {stat.suffix ? (
                  <span className="text-accent">{stat.suffix}</span>
                ) : null}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}

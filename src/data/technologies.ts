export interface Technology {
  name: string;
  description: string;
}

export interface TechnologyGroup {
  id: string;
  label: string;
  summary: string;
  technologies: Technology[];
}

export const TECHNOLOGY_GROUPS: TechnologyGroup[] = [
  {
    id: "backend",
    label: "Backend",
    summary: "The language, runtime and framework every service is built on.",
    technologies: [
      {
        name: "Java 25 LTS",
        description:
          "Modern language baseline: records, pattern matching and virtual threads.",
      },
      {
        name: "Spring Boot",
        description:
          "Service runtime, auto-configuration, validation and production endpoints.",
      },
      {
        name: "Spring Cloud",
        description:
          "Discovery, externalized configuration and the API gateway.",
      },
      {
        name: "Spring Security",
        description:
          "JWT authentication, RBAC and tenant-aware authorization.",
      },
      {
        name: "Spring Data JPA",
        description:
          "Persistence with explicit transaction boundaries and locking.",
      },
      {
        name: "Maven",
        description:
          "Multi-module builds with reproducible dependency management.",
      },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    summary: "Stateful dependencies, run locally and deployed as containers.",
    technologies: [
      {
        name: "PostgreSQL",
        description:
          "System of record for payments, merchants, sagas and the ledger.",
      },
      {
        name: "RabbitMQ",
        description:
          "Durable event backbone with retries and dead-letter exchanges.",
      },
      {
        name: "Redis",
        description:
          "Idempotency claims, rate limits and replay guards with TTLs.",
      },
      {
        name: "Docker",
        description:
          "Reproducible multi-stage images for every service.",
      },
      {
        name: "Docker Compose",
        description:
          "One-command local platform with all dependencies wired.",
      },
    ],
  },
  {
    id: "distributed",
    label: "Distributed systems",
    summary: "The patterns that make partial failure survivable.",
    technologies: [
      {
        name: "Saga Pattern",
        description:
          "Persistent coordination across services with compensating actions.",
      },
      {
        name: "Transactional Outbox",
        description:
          "Atomic state change and event publication in one transaction.",
      },
      {
        name: "Inbox Pattern",
        description:
          "Deduplicated, at-least-once event consumption.",
      },
      {
        name: "Idempotency",
        description:
          "Safe retries for payment APIs, consumers and provider calls.",
      },
      {
        name: "Event-Driven Architecture",
        description:
          "Loose coupling through durable, versioned domain events.",
      },
      {
        name: "Resilience4j",
        description:
          "Circuit breakers, bulkheads, retries and time limiters.",
      },
    ],
  },
  {
    id: "observability",
    label: "Observability",
    summary: "One request, twelve services, a single trace.",
    technologies: [
      {
        name: "OpenTelemetry",
        description:
          "Vendor-neutral traces and context propagation across HTTP and AMQP.",
      },
      {
        name: "Micrometer",
        description:
          "Application and business metrics exposed for scraping.",
      },
      {
        name: "Prometheus",
        description:
          "Time-series metrics with alerting rules for payment health.",
      },
      {
        name: "Grafana",
        description:
          "Dashboards that connect metrics, traces and logs.",
      },
      {
        name: "Loki",
        description:
          "Structured logs indexed by service, trace ID and merchant.",
      },
      {
        name: "Tempo",
        description:
          "Distributed trace storage for the full payment path.",
      },
    ],
  },
  {
    id: "testing",
    label: "Testing",
    summary: "Proof for duplicates, compensations and ledger invariants.",
    technologies: [
      {
        name: "JUnit 5",
        description:
          "Domain and unit tests with clear lifecycle control.",
      },
      {
        name: "Mockito",
        description:
          "Isolated collaborators for deterministic service tests.",
      },
      {
        name: "Testcontainers",
        description:
          "Integration tests against real PostgreSQL and RabbitMQ.",
      },
      {
        name: "WireMock",
        description:
          "Deterministic provider responses, timeouts and webhook deliveries.",
      },
      {
        name: "k6",
        description:
          "Load tests for payment throughput and tail latency.",
      },
    ],
  },
];

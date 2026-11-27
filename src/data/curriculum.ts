export type CurriculumCategory =
  | "foundations"
  | "core"
  | "distributed"
  | "reliability"
  | "testing";

export type Difficulty = "Foundational" | "Intermediate" | "Advanced" | "Expert";

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  /** Duration in hours. The 15 modules sum to exactly 23 hours. */
  duration: number;
  difficulty: Difficulty;
  category: CurriculumCategory;
  summary: string;
  objectives: string[];
  topics: string[];
  implementation: string;
  deliverable: string;
}

export const CATEGORY_META: Record<
  CurriculumCategory,
  { label: string; shortLabel: string; color: string }
> = {
  foundations: {
    label: "Foundations",
    shortLabel: "Foundations",
    color: "#a1a1aa",
  },
  core: {
    label: "Core implementation",
    shortLabel: "Core",
    color: "#f59e0b",
  },
  distributed: {
    label: "Distributed systems",
    shortLabel: "Distributed",
    color: "#3b82f6",
  },
  reliability: {
    label: "Reliability and security",
    shortLabel: "Reliability",
    color: "#22c55e",
  },
  testing: {
    label: "Testing and deployment",
    shortLabel: "Testing & deploy",
    color: "#8b8b96",
  },
};

export const CURRICULUM: CurriculumModule[] = [
  {
    id: "module-01",
    number: 1,
    title: "Understanding Payment Systems and Distributed Architecture",
    duration: 1,
    difficulty: "Foundational",
    category: "foundations",
    summary:
      "Map the money movement behind a card payment, then translate that reality into service boundaries you can defend.",
    objectives: [
      "Explain how an authorization travels between merchant, processor, issuer and acquirer.",
      "Model a payment as an explicit state machine instead of a mutable status column.",
      "Decide which responsibilities belong in a monolith and which justify a service boundary.",
    ],
    topics: [
      "Online payment architecture",
      "Merchant, customer, processor, issuer and acquirer",
      "Authorization vs capture",
      "Payment lifecycle and state transitions",
      "Monolith vs microservices",
      "Distributed transactions",
      "Eventual consistency",
      "Distributed failure scenarios",
    ],
    implementation:
      "Sketch the PayFlow bounded contexts, write the first payment lifecycle diagram, and build a failure-mode catalogue that later modules will answer.",
    deliverable: "PayFlow architecture and payment lifecycle design",
  },
  {
    id: "module-02",
    number: 2,
    title: "Project Initialization and Infrastructure",
    duration: 1,
    difficulty: "Foundational",
    category: "foundations",
    summary:
      "Create the repository, service skeleton and local infrastructure that every later module builds on.",
    objectives: [
      "Bootstrap independent Spring Boot services with a shared Maven parent.",
      "Run PostgreSQL, RabbitMQ and Redis locally with a single Docker Compose command.",
      "Manage schema changes and environment configuration without manual steps.",
    ],
    topics: [
      "Java and Spring Boot setup",
      "Independent service structure",
      "Maven",
      "Docker and Docker Compose",
      "PostgreSQL",
      "RabbitMQ",
      "Redis",
      "Environment configuration",
      "Flyway",
    ],
    implementation:
      "Scaffold the multi-service Maven project, author the Compose stack, and wire Flyway migrations into the first services.",
    deliverable: "Running development infrastructure",
  },
  {
    id: "module-03",
    number: 3,
    title: "Service Discovery, Configuration and API Gateway",
    duration: 1.5,
    difficulty: "Intermediate",
    category: "foundations",
    summary:
      "Give the platform a front door: dynamic discovery, centralized configuration and a gateway that carries context through every hop.",
    objectives: [
      "Register and resolve services through Eureka without hard-coded hosts.",
      "Externalize configuration through Spring Cloud Config.",
      "Implement routing, rate limiting and correlation-ID propagation at the edge.",
    ],
    topics: [
      "Service discovery",
      "Eureka",
      "Service registration",
      "Spring Cloud Config",
      "Spring Cloud Gateway",
      "Routing and filters",
      "Rate limiting",
      "Correlation IDs",
    ],
    implementation:
      "Stand up Eureka and Config Server, then configure gateway routes and filters that attach a correlation ID to every inbound request.",
    deliverable: "Working service discovery and gateway",
  },
  {
    id: "module-04",
    number: 4,
    title: "Identity, Authentication and Merchant Management",
    duration: 1.5,
    difficulty: "Intermediate",
    category: "reliability",
    summary:
      "Model tenants, credentials and permissions so every payment request can be traced to a verified merchant.",
    objectives: [
      "Implement JWT authentication with rotating refresh tokens and role-based access.",
      "Design merchant onboarding with hashed, rotatable API keys.",
      "Prevent cross-tenant access and IDOR with explicit authorization checks.",
    ],
    topics: [
      "Spring Security",
      "JWT",
      "Refresh token rotation",
      "RBAC",
      "Merchant onboarding",
      "API key generation and hashing",
      "API key rotation",
      "Multi-tenant security",
      "IDOR prevention",
    ],
    implementation:
      "Build Identity and Merchant services, including API key generation, hashing, rotation and tenant-scoped resource access.",
    deliverable: "Identity and Merchant Services",
  },
  {
    id: "module-05",
    number: 5,
    title: "Payment Service: The Core Domain",
    duration: 2,
    difficulty: "Advanced",
    category: "core",
    summary:
      "Turn the payment lifecycle into a domain model with real invariants, precise money handling and guarded transitions.",
    objectives: [
      "Model payments as aggregates with explicit, enforced state transitions.",
      "Handle money with BigDecimal and currency-aware rounding.",
      "Publish domain events and protect concurrent updates with optimistic locking.",
    ],
    topics: [
      "Domain-driven design",
      "Payment aggregates",
      "BigDecimal and currency precision",
      "Payment state machine",
      "Authorization, capture, cancellation and expiration",
      "DTOs",
      "Validation",
      "Domain events",
      "Optimistic locking",
    ],
    implementation:
      "Implement authorization, capture, cancellation and expiration endpoints backed by a payment state machine and domain events.",
    deliverable: "Complete Payment Service",
  },
  {
    id: "module-06",
    number: 6,
    title: "Idempotency and Reliable Payment APIs",
    duration: 2,
    difficulty: "Advanced",
    category: "reliability",
    summary:
      "Make a payment endpoint safe to call twice — or five times — without ever charging a customer twice.",
    objectives: [
      "Design an idempotency-key contract with request fingerprinting.",
      "Implement atomic key claiming with Redis and a database fallback.",
      "Resolve concurrent duplicates and make consumers idempotent.",
    ],
    topics: [
      "Duplicate payment requests",
      "Idempotency keys",
      "Redis and database-backed idempotency",
      "Request fingerprinting",
      "Concurrent requests",
      "Atomic operations",
      "Database uniqueness",
      "Idempotent consumers",
    ],
    implementation:
      "Add an idempotency filter and persistence layer, then prove the behaviour under concurrent duplicate requests.",
    deliverable: "Duplicate-safe payment APIs",
  },
  {
    id: "module-07",
    number: 7,
    title: "RabbitMQ and Event-Driven Architecture",
    duration: 2,
    difficulty: "Intermediate",
    category: "distributed",
    summary:
      "Replace synchronous chains with durable, routable events and an honest retry strategy.",
    objectives: [
      "Choose direct, topic or fanout exchanges based on routing needs.",
      "Configure durable queues, acknowledgements and dead-letter exchanges.",
      "Handle poison messages with bounded retries instead of losing events.",
    ],
    topics: [
      "Exchanges and queues",
      "Direct, topic and fanout exchanges",
      "Routing keys",
      "Producers and consumers",
      "Acknowledgements",
      "Durable queues",
      "Retry mechanisms",
      "Dead-letter exchanges",
      "Poison messages",
    ],
    implementation:
      "Introduce the RabbitMQ topology, event contracts and consumers for the payment and notification workflows.",
    deliverable: "Asynchronous communication between services",
  },
  {
    id: "module-08",
    number: 8,
    title: "Transactional Outbox and Reliable Messaging",
    duration: 2,
    difficulty: "Advanced",
    category: "distributed",
    summary:
      "Close the dual-write gap between committing business state and publishing the event that describes it.",
    objectives: [
      "Persist outbox records in the same transaction as the domain change.",
      "Publish at least once with a relay and deduplicate with an inbox.",
      "Recover in-flight events after a restart without duplicates or gaps.",
    ],
    topics: [
      "Dual-write problem",
      "Transactional outbox",
      "Event publishing",
      "At-least-once delivery",
      "Inbox pattern",
      "Message deduplication",
      "Idempotent consumers",
      "Eventual consistency",
      "Recovery after restarts",
    ],
    implementation:
      "Add an outbox table, relay publisher and inbox consumer guard, then simulate broker outages and process restarts.",
    deliverable: "Reliable event publishing and consumption",
  },
  {
    id: "module-09",
    number: 9,
    title: "Saga Pattern and Payment Orchestration",
    duration: 1.5,
    difficulty: "Expert",
    category: "distributed",
    summary:
      "Coordinate a multi-service payment without a distributed transaction — including every compensation path.",
    objectives: [
      "Compare choreography and orchestration for the PayFlow workflow.",
      "Persist saga state so recovery survives a process restart.",
      "Design compensations, timeouts and retries for partial failure.",
    ],
    topics: [
      "Distributed transactions",
      "Saga pattern",
      "Choreography vs orchestration",
      "Saga coordinator",
      "Saga persistence",
      "Compensating transactions",
      "Timeouts",
      "Retries",
      "Recovery after service restarts",
    ],
    implementation:
      "Build a persistent saga coordinator that drives authorization, ledger posting and notification with compensating actions.",
    deliverable: "Persistent payment saga",
  },
  {
    id: "module-10",
    number: 10,
    title: "External Payment Provider Integration",
    duration: 1.5,
    difficulty: "Advanced",
    category: "core",
    summary:
      "Isolate provider quirks behind an adapter and treat the network as hostile.",
    objectives: [
      "Define a provider-agnostic port and implement it with an adapter.",
      "Support hosted checkout, tokenization and provider authentication.",
      "Verify webhook signatures and reject replayed callbacks.",
    ],
    topics: [
      "Provider abstraction",
      "Adapter pattern",
      "Hosted checkout",
      "Tokenization",
      "Provider authentication",
      "Authorization and capture",
      "Provider timeouts",
      "Webhook verification",
      "Replay protection",
      "Sandbox integration",
    ],
    implementation:
      "Integrate a sandbox provider behind the adapter contract, including authorization, capture, timeout handling and signed webhooks.",
    deliverable: "Working sandbox payment integration",
  },
  {
    id: "module-11",
    number: 11,
    title: "Double-Entry Ledger and Refunds",
    duration: 1.5,
    difficulty: "Advanced",
    category: "core",
    summary:
      "Record money the way accountants do: immutable journal entries where every debit has a matching credit.",
    objectives: [
      "Model accounts and balanced journal entries with immutable records.",
      "Derive balances from entries and enforce ledger invariants.",
      "Implement full, partial and reversal refunds with reconciliation references.",
    ],
    topics: [
      "Double-entry bookkeeping",
      "Debits and credits",
      "Accounts",
      "Journal entries",
      "Immutable financial records",
      "Balance calculations",
      "Ledger invariants",
      "Full and partial refunds",
      "Reversals",
      "Reconciliation references",
    ],
    implementation:
      "Build Ledger and Refund services with balanced postings, invariant checks and refund flows tied to the original capture.",
    deliverable: "Ledger and Refund Services",
  },
  {
    id: "module-12",
    number: 12,
    title: "Distributed Tracing, Structured Logging and Observability",
    duration: 1.5,
    difficulty: "Intermediate",
    category: "reliability",
    summary:
      "Follow one payment across twelve services using logs, metrics and traces that share the same identifiers.",
    objectives: [
      "Instrument services with OpenTelemetry and Micrometer.",
      "Correlate logs and traces with trace, span and correlation IDs.",
      "Build Grafana dashboards and business metrics for payment health.",
    ],
    topics: [
      "Logs, metrics and traces",
      "Structured logging",
      "Correlation IDs",
      "Trace IDs and span IDs",
      "OpenTelemetry",
      "Micrometer",
      "Prometheus",
      "Grafana",
      "Loki",
      "Tempo",
      "Custom business metrics",
    ],
    implementation:
      "Wire the observability stack, propagate context across HTTP and RabbitMQ, and build a payment dashboard in Grafana.",
    deliverable: "Full observability stack",
  },
  {
    id: "module-13",
    number: 13,
    title: "Resilience, Security and Failure Handling",
    duration: 1.5,
    difficulty: "Advanced",
    category: "reliability",
    summary:
      "Assume every dependency will fail, then decide precisely how the platform should degrade.",
    objectives: [
      "Apply circuit breakers, timeouts, bulkheads and jittered retries with Resilience4j.",
      "Harden service-to-service communication and secrets handling.",
      "Produce audit trails and close common OWASP API risks.",
    ],
    topics: [
      "Circuit breakers",
      "Retry and exponential backoff",
      "Jitter",
      "Timeouts",
      "Bulkheads",
      "Rate limiting",
      "Provider outages",
      "Secrets management",
      "Secure service communication",
      "Audit logging",
      "OWASP API security",
    ],
    implementation:
      "Add resilience policies around provider calls and broker consumers, then run failure drills against the platform.",
    deliverable: "Resilient payment platform",
  },
  {
    id: "module-14",
    number: 14,
    title: "Testing Distributed Payment Systems",
    duration: 1,
    difficulty: "Advanced",
    category: "testing",
    summary:
      "Prove the hard parts: duplicates, compensations and ledger invariants — not just happy-path controllers.",
    objectives: [
      "Unit test domain invariants with JUnit 5 and Mockito.",
      "Run integration tests against real infrastructure with Testcontainers.",
      "Verify provider contracts with WireMock and saga compensation end to end.",
    ],
    topics: [
      "JUnit 5",
      "Mockito",
      "Integration testing",
      "Spring Boot Test",
      "Testcontainers",
      "WireMock",
      "Contract testing",
      "Idempotency tests",
      "Saga compensation tests",
      "Ledger invariants",
      "End-to-end tests",
    ],
    implementation:
      "Build the test pyramid for PayFlow, including idempotency, compensation, ledger invariant and end-to-end scenarios.",
    deliverable: "Automated test suite",
  },
  {
    id: "module-15",
    number: 15,
    title: "Deployment, CI/CD and Production Readiness",
    duration: 1.5,
    difficulty: "Intermediate",
    category: "testing",
    summary:
      "Ship the platform: reproducible images, a real pipeline and the operational basics that keep it alive.",
    objectives: [
      "Build small, reproducible images with multi-stage Docker builds.",
      "Automate build, test and publish with GitHub Actions.",
      "Configure HTTPS, reverse proxying, persistence, backups and monitoring.",
    ],
    topics: [
      "Docker multi-stage builds",
      "GitHub Actions",
      "Maven CI",
      "Container publishing",
      "Environment-specific configuration",
      "HTTPS",
      "Reverse proxy",
      "Persistent volumes",
      "Backups",
      "Monitoring deployed services",
    ],
    implementation:
      "Containerize every service, add the CI/CD pipeline and deploy the full platform behind a reverse proxy with persistent volumes.",
    deliverable: "Deployed PayFlow platform",
  },
];

export const TOTAL_HOURS = CURRICULUM.reduce(
  (total, module) => total + module.duration,
  0,
);

export const TOTAL_MODULES = CURRICULUM.length;

export const CATEGORY_FILTERS: Array<{
  value: "all" | CurriculumCategory;
  label: string;
  count: number;
}> = [
  { value: "all", label: "All modules", count: CURRICULUM.length },
  ...(
    Object.keys(CATEGORY_META) as CurriculumCategory[]
  ).map((category) => ({
    value: category,
    label: CATEGORY_META[category].label,
    count: CURRICULUM.filter((module) => module.category === category).length,
  })),
];

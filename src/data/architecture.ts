export type ArchitectureNodeKind = "service" | "infrastructure" | "external";

export type ArchitectureGroupId =
  | "edge"
  | "platform"
  | "domain"
  | "orchestration"
  | "financial"
  | "data"
  | "observability";

export type ConnectionType = "sync" | "async" | "observability" | "data";

export interface ArchitectureNode {
  id: string;
  name: string;
  /** Shorter label used inside the diagram. */
  diagramLabel: string;
  kind: ArchitectureNodeKind;
  group: ArchitectureGroupId;
  port?: string;
  tagline: string;
  responsibility: string;
  communication: string;
  dataStore: string;
  technologies: string[];
  /** Diagram coordinates (centre of the node) for the desktop canvas. */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ArchitectureConnection {
  id: string;
  from: string;
  to: string;
  type: ConnectionType;
  label: string;
}

export interface ArchitectureGroup {
  id: ArchitectureGroupId;
  label: string;
  description: string;
}

export interface PaymentFlowStep {
  nodeId: string;
  title: string;
  detail: string;
}

export const ARCHITECTURE_GROUPS: ArchitectureGroup[] = [
  {
    id: "edge",
    label: "Edge",
    description: "The only public entry point into the platform.",
  },
  {
    id: "platform",
    label: "Platform services",
    description: "Discovery and externalized configuration for every service.",
  },
  {
    id: "domain",
    label: "Core domain",
    description: "Tenants, credentials and the payment aggregate itself.",
  },
  {
    id: "orchestration",
    label: "Orchestration and providers",
    description: "Long-running coordination and the outside world.",
  },
  {
    id: "financial",
    label: "Financial and messaging",
    description: "Immutable money records and customer-facing events.",
  },
  {
    id: "data",
    label: "Data plane",
    description: "Stateful infrastructure owned by the platform.",
  },
  {
    id: "observability",
    label: "Observability plane",
    description: "Traces, metrics and logs for one shared request path.",
  },
];

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "config-server",
    name: "Config Server",
    diagramLabel: "Config Server",
    kind: "service",
    group: "platform",
    port: "8888",
    tagline: "Externalized configuration",
    responsibility:
      "Serves environment-specific configuration to every service from a Git-backed source. Services start with a local bootstrap file and resolve the rest at boot.",
    communication: "HTTP configuration fetch on startup, with refresh support.",
    dataStore: "Git-backed configuration repository.",
    technologies: ["Spring Cloud Config", "Git", "Spring Boot"],
    x: 180,
    y: 80,
    width: 188,
    height: 64,
  },
  {
    id: "discovery-server",
    name: "Eureka Discovery Server",
    diagramLabel: "Eureka",
    kind: "service",
    group: "platform",
    port: "8761",
    tagline: "Service registry",
    responsibility:
      "Maintains the live registry of service instances. Clients register on startup and send heartbeats, so the gateway and orchestrator resolve healthy instances instead of fixed hosts.",
    communication: "REST registration and heartbeats; clients cache the registry locally.",
    dataStore: "In-memory registry (replicated in a real deployment).",
    technologies: ["Spring Cloud Netflix Eureka", "Spring Boot"],
    x: 410,
    y: 80,
    width: 188,
    height: 64,
  },
  {
    id: "api-gateway",
    name: "API Gateway",
    diagramLabel: "API Gateway",
    kind: "service",
    group: "edge",
    port: "8080",
    tagline: "Routing, auth and rate limits",
    responsibility:
      "The single public entry point. It validates tokens, enforces per-merchant rate limits, attaches correlation IDs and routes requests to internal services.",
    communication: "Inbound HTTPS; outbound REST through the discovery client.",
    dataStore: "Redis for rate-limit counters. No business data.",
    technologies: [
      "Spring Cloud Gateway",
      "Spring Security",
      "Redis",
      "Resilience4j",
    ],
    x: 800,
    y: 80,
    width: 188,
    height: 64,
  },
  {
    id: "identity-service",
    name: "Identity Service",
    diagramLabel: "Identity",
    kind: "service",
    group: "domain",
    port: "8081",
    tagline: "Users, tokens and roles",
    responsibility:
      "Authenticates users, issues short-lived access tokens and rotates refresh tokens. Owns roles and the permissions attached to them.",
    communication: "REST from the gateway; publishes security audit events.",
    dataStore: "PostgreSQL schema identity — users, roles, refresh tokens.",
    technologies: [
      "Spring Security",
      "Spring Data JPA",
      "PostgreSQL",
      "JWT",
    ],
    x: 320,
    y: 225,
    width: 188,
    height: 64,
  },
  {
    id: "merchant-service",
    name: "Merchant Service",
    diagramLabel: "Merchant",
    kind: "service",
    group: "domain",
    port: "8082",
    tagline: "Tenants and API keys",
    responsibility:
      "Owns merchant onboarding, tenant metadata and API-key lifecycle. Keys are stored as hashes and can be rotated without downtime.",
    communication: "REST from the gateway and internal services.",
    dataStore: "PostgreSQL schema merchant — merchants, API key hashes.",
    technologies: [
      "Spring Data JPA",
      "PostgreSQL",
      "Spring Security",
      "Flyway",
    ],
    x: 560,
    y: 225,
    width: 188,
    height: 64,
  },
  {
    id: "payment-service",
    name: "Payment Service",
    diagramLabel: "Payment Service",
    kind: "service",
    group: "domain",
    port: "8083",
    tagline: "Payment aggregate and state machine",
    responsibility:
      "The core domain. Enforces the payment state machine, idempotency, money precision and domain invariants before any provider call happens.",
    communication:
      "REST from the gateway; publishes and consumes domain events through RabbitMQ.",
    dataStore:
      "PostgreSQL schema payment — payments, transitions, outbox. Redis for idempotency keys.",
    technologies: [
      "Spring Data JPA",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "Flyway",
    ],
    x: 800,
    y: 225,
    width: 188,
    height: 64,
  },
  {
    id: "refund-service",
    name: "Refund Service",
    diagramLabel: "Refund Service",
    kind: "service",
    group: "domain",
    port: "8087",
    tagline: "Full, partial and reversal refunds",
    responsibility:
      "Validates refund eligibility against the captured payment, then requests a balanced reversal in the ledger and the provider.",
    communication: "REST from the gateway; asynchronous status events.",
    dataStore: "PostgreSQL schema refund — refunds and provider references.",
    technologies: [
      "Spring Data JPA",
      "PostgreSQL",
      "RabbitMQ",
      "Resilience4j",
    ],
    x: 1040,
    y: 225,
    width: 188,
    height: 64,
  },
  {
    id: "notification-service",
    name: "Notification Service",
    diagramLabel: "Notification",
    kind: "service",
    group: "financial",
    port: "8088",
    tagline: "Merchant-facing events",
    responsibility:
      "Consumes payment and refund events and produces merchant notifications. Delivery is idempotent so a replayed event never sends twice.",
    communication: "Async consumer only. No synchronous callers.",
    dataStore:
      "PostgreSQL schema notification — delivery log and inbox. No financial state.",
    technologies: ["Spring AMQP", "RabbitMQ", "PostgreSQL", "Thymeleaf"],
    x: 320,
    y: 370,
    width: 188,
    height: 64,
  },
  {
    id: "payment-orchestrator",
    name: "Payment Orchestrator",
    diagramLabel: "Payment Orchestrator",
    kind: "service",
    group: "orchestration",
    port: "8084",
    tagline: "Persistent saga coordinator",
    responsibility:
      "Drives the payment saga: provider authorization, ledger posting and notification, with persisted state, retries and compensating actions.",
    communication:
      "Consumes payment events; calls the provider adapter and ledger over REST.",
    dataStore: "PostgreSQL schema saga — saga instances and step history.",
    technologies: [
      "Spring Statemachine concepts",
      "Spring Data JPA",
      "PostgreSQL",
      "RabbitMQ",
    ],
    x: 800,
    y: 370,
    width: 188,
    height: 64,
  },
  {
    id: "provider-adapter",
    name: "Provider Adapter",
    diagramLabel: "Provider Adapter",
    kind: "service",
    group: "orchestration",
    port: "8085",
    tagline: "Anti-corruption layer",
    responsibility:
      "Translates PayFlow commands into a specific provider’s API and normalizes the response. Provider quirks never leak into the domain.",
    communication:
      "REST from the orchestrator; outbound HTTPS to the provider with timeouts.",
    dataStore: "No business data. Request/response metadata only.",
    technologies: [
      "Spring WebClient",
      "Resilience4j",
      "Jackson",
      "WireMock",
    ],
    x: 1040,
    y: 370,
    width: 188,
    height: 64,
  },
  {
    id: "external-provider",
    name: "External Provider (sandbox)",
    diagramLabel: "Provider (sandbox)",
    kind: "external",
    group: "orchestration",
    port: "HTTPS",
    tagline: "Third-party payment provider",
    responsibility:
      "A sandbox payment provider used throughout the course. It authorizes and captures payments and sends signed webhook callbacks.",
    communication:
      "HTTPS API calls from the adapter; signed webhook callbacks to PayFlow.",
    dataStore: "Owned by the provider. Never accessed directly.",
    technologies: ["Sandbox API", "Signed webhooks", "Hosted checkout"],
    x: 1235,
    y: 370,
    width: 150,
    height: 60,
  },
  {
    id: "ledger-service",
    name: "Ledger Service",
    diagramLabel: "Ledger",
    kind: "service",
    group: "financial",
    port: "8086",
    tagline: "Double-entry financial records",
    responsibility:
      "Writes immutable, balanced journal entries for captures and refunds. Balances are derived, never updated in place, and every posting is idempotent.",
    communication: "REST from the orchestrator and refund service.",
    dataStore:
      "PostgreSQL schema ledger — accounts, journal entries, postings.",
    technologies: [
      "Spring Data JPA",
      "PostgreSQL",
      "Flyway",
      "JUnit 5",
    ],
    x: 660,
    y: 520,
    width: 188,
    height: 64,
  },
  {
    id: "webhook-service",
    name: "Webhook Service",
    diagramLabel: "Webhook",
    kind: "service",
    group: "orchestration",
    port: "8089",
    tagline: "Verified inbound callbacks",
    responsibility:
      "Receives provider callbacks, verifies signatures, rejects replays and converts each unique event into an internal command exactly once.",
    communication:
      "Inbound HTTPS from the provider; async commands into the platform.",
    dataStore:
      "PostgreSQL schema webhook — event log. Redis for replay protection.",
    technologies: ["Spring Web", "Redis", "RabbitMQ", "HMAC verification"],
    x: 940,
    y: 520,
    width: 188,
    height: 64,
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    diagramLabel: "PostgreSQL",
    kind: "infrastructure",
    group: "data",
    port: "5432",
    tagline: "System of record",
    responsibility:
      "Stores payments, merchants, ledger entries and saga state. Each service owns its schema; there is no shared-table integration.",
    communication: "JDBC connection pools from each owning service.",
    dataStore:
      "Schemas per service: identity, merchant, payment, saga, ledger, refund, notification, webhook.",
    technologies: ["PostgreSQL", "Flyway", "HikariCP"],
    x: 620,
    y: 665,
    width: 152,
    height: 52,
  },
  {
    id: "rabbitmq",
    name: "RabbitMQ",
    diagramLabel: "RabbitMQ",
    kind: "infrastructure",
    group: "data",
    port: "5672",
    tagline: "Durable event backbone",
    responsibility:
      "Carries domain events between services with durable queues, retries and dead-letter exchanges. Publishers use the transactional outbox.",
    communication: "AMQP 0-9-1 from producers and consumers.",
    dataStore: "Durable queues and dead-letter exchanges.",
    technologies: ["RabbitMQ", "Spring AMQP", "Dead-letter queues"],
    x: 830,
    y: 665,
    width: 152,
    height: 52,
  },
  {
    id: "redis",
    name: "Redis",
    diagramLabel: "Redis",
    kind: "infrastructure",
    group: "data",
    port: "6379",
    tagline: "Ephemeral coordination",
    responsibility:
      "Holds idempotency claims, gateway rate-limit counters and webhook replay guards. Nothing financial lives only in Redis.",
    communication: "Redis protocol from the gateway, payment and webhook services.",
    dataStore: "Key-value cache with TTLs. Rebuildable by design.",
    technologies: ["Redis", "Spring Data Redis", "Lettuce"],
    x: 1040,
    y: 665,
    width: 152,
    height: 52,
  },
  {
    id: "otel-collector",
    name: "OpenTelemetry Collector",
    diagramLabel: "OTel Collector",
    kind: "infrastructure",
    group: "observability",
    port: "4317",
    tagline: "Telemetry pipeline",
    responsibility:
      "Receives OTLP traces, metrics and logs from every service, applies batching and resource attributes, then exports to the observability backends.",
    communication: "OTLP over gRPC/HTTP; fan-out exporters.",
    dataStore: "Stateless pipeline with bounded buffers.",
    technologies: ["OpenTelemetry Collector", "OTLP", "Resource attributes"],
    x: 240,
    y: 665,
    width: 152,
    height: 52,
  },
  {
    id: "prometheus",
    name: "Prometheus",
    diagramLabel: "Prometheus",
    kind: "infrastructure",
    group: "observability",
    port: "9090",
    tagline: "Metrics and alert rules",
    responsibility:
      "Scrapes Micrometer endpoints and stores time-series metrics for payment throughput, latency, error rates and broker health.",
    communication: "HTTP scrape; PromQL queries from Grafana.",
    dataStore: "Local time-series database with retention limits.",
    technologies: ["Prometheus", "Micrometer", "PromQL"],
    x: 300,
    y: 790,
    width: 152,
    height: 52,
  },
  {
    id: "loki",
    name: "Loki",
    diagramLabel: "Loki",
    kind: "infrastructure",
    group: "observability",
    port: "3100",
    tagline: "Structured log storage",
    responsibility:
      "Stores structured JSON logs indexed by labels such as service, trace ID and merchant. Logs are queried from Grafana next to the trace they belong to.",
    communication: "HTTP push from the collector; LogQL from Grafana.",
    dataStore: "Object-backed log store with label index.",
    technologies: ["Loki", "LogQL", "Structured JSON logging"],
    x: 480,
    y: 790,
    width: 152,
    height: 52,
  },
  {
    id: "tempo",
    name: "Tempo",
    diagramLabel: "Tempo",
    kind: "infrastructure",
    group: "observability",
    port: "3200",
    tagline: "Distributed trace storage",
    responsibility:
      "Stores spans for complete payment traces, from the gateway through the saga to the provider callback. Trace IDs link every log line.",
    communication: "OTLP ingestion; trace queries from Grafana.",
    dataStore: "Object-backed trace store.",
    technologies: ["Tempo", "OpenTelemetry", "TraceQL"],
    x: 660,
    y: 790,
    width: 152,
    height: 52,
  },
  {
    id: "grafana",
    name: "Grafana",
    diagramLabel: "Grafana",
    kind: "infrastructure",
    group: "observability",
    port: "3000",
    tagline: "Dashboards and investigation",
    responsibility:
      "One investigation surface. Payment dashboards combine Prometheus metrics, Tempo traces and Loki logs, linked by trace and correlation IDs.",
    communication: "Queries Prometheus, Loki and Tempo over HTTP.",
    dataStore: "Dashboard and alert configuration.",
    technologies: ["Grafana", "Prometheus", "Loki", "Tempo"],
    x: 900,
    y: 790,
    width: 152,
    height: 52,
  },
];

export const ARCHITECTURE_CONNECTIONS: ArchitectureConnection[] = [
  {
    id: "gw-identity",
    from: "api-gateway",
    to: "identity-service",
    type: "sync",
    label: "Authentication routes",
  },
  {
    id: "gw-merchant",
    from: "api-gateway",
    to: "merchant-service",
    type: "sync",
    label: "Merchant routes",
  },
  {
    id: "gw-payment",
    from: "api-gateway",
    to: "payment-service",
    type: "sync",
    label: "Payment routes",
  },
  {
    id: "gw-refund",
    from: "api-gateway",
    to: "refund-service",
    type: "sync",
    label: "Refund routes",
  },
  {
    id: "payment-merchant",
    from: "payment-service",
    to: "merchant-service",
    type: "sync",
    label: "Validate merchant",
  },
  {
    id: "orchestrator-adapter",
    from: "payment-orchestrator",
    to: "provider-adapter",
    type: "sync",
    label: "Authorize and capture",
  },
  {
    id: "orchestrator-ledger",
    from: "payment-orchestrator",
    to: "ledger-service",
    type: "sync",
    label: "Post journal entries",
  },
  {
    id: "refund-ledger",
    from: "refund-service",
    to: "ledger-service",
    type: "sync",
    label: "Post reversal",
  },
  {
    id: "refund-payment",
    from: "refund-service",
    to: "payment-service",
    type: "sync",
    label: "Read original capture",
  },
  {
    id: "webhook-payment",
    from: "webhook-service",
    to: "payment-service",
    type: "sync",
    label: "Apply verified event",
  },
  {
    id: "adapter-provider",
    from: "provider-adapter",
    to: "external-provider",
    type: "sync",
    label: "Sandbox provider API",
  },
  {
    id: "payment-orchestrator",
    from: "payment-service",
    to: "payment-orchestrator",
    type: "async",
    label: "payment.authorized",
  },
  {
    id: "orchestrator-payment",
    from: "payment-orchestrator",
    to: "payment-service",
    type: "async",
    label: "Saga commands",
  },
  {
    id: "payment-notification",
    from: "payment-service",
    to: "notification-service",
    type: "async",
    label: "payment.succeeded",
  },
  {
    id: "orchestrator-notification",
    from: "payment-orchestrator",
    to: "notification-service",
    type: "async",
    label: "Saga status events",
  },
  {
    id: "provider-webhook",
    from: "external-provider",
    to: "webhook-service",
    type: "async",
    label: "Signed provider callback",
  },
  {
    id: "webhook-orchestrator",
    from: "webhook-service",
    to: "payment-orchestrator",
    type: "async",
    label: "webhook.received",
  },
  {
    id: "identity-postgres",
    from: "identity-service",
    to: "postgres",
    type: "data",
    label: "identity schema",
  },
  {
    id: "merchant-postgres",
    from: "merchant-service",
    to: "postgres",
    type: "data",
    label: "merchant schema",
  },
  {
    id: "payment-postgres",
    from: "payment-service",
    to: "postgres",
    type: "data",
    label: "payment schema",
  },
  {
    id: "orchestrator-postgres",
    from: "payment-orchestrator",
    to: "postgres",
    type: "data",
    label: "saga schema",
  },
  {
    id: "refund-postgres",
    from: "refund-service",
    to: "postgres",
    type: "data",
    label: "refund schema",
  },
  {
    id: "ledger-postgres",
    from: "ledger-service",
    to: "postgres",
    type: "data",
    label: "ledger schema",
  },
  {
    id: "gateway-redis",
    from: "api-gateway",
    to: "redis",
    type: "data",
    label: "rate-limit counters",
  },
  {
    id: "payment-redis",
    from: "payment-service",
    to: "redis",
    type: "data",
    label: "idempotency claims",
  },
  {
    id: "webhook-redis",
    from: "webhook-service",
    to: "redis",
    type: "data",
    label: "replay guard",
  },
  {
    id: "payment-rabbit",
    from: "payment-service",
    to: "rabbitmq",
    type: "data",
    label: "publish events",
  },
  {
    id: "orchestrator-rabbit",
    from: "payment-orchestrator",
    to: "rabbitmq",
    type: "data",
    label: "publish saga events",
  },
  {
    id: "notification-rabbit",
    from: "notification-service",
    to: "rabbitmq",
    type: "data",
    label: "consume events",
  },
  {
    id: "otel-prometheus",
    from: "otel-collector",
    to: "prometheus",
    type: "observability",
    label: "metrics export",
  },
  {
    id: "otel-loki",
    from: "otel-collector",
    to: "loki",
    type: "observability",
    label: "logs export",
  },
  {
    id: "otel-tempo",
    from: "otel-collector",
    to: "tempo",
    type: "observability",
    label: "traces export",
  },
  {
    id: "prometheus-grafana",
    from: "prometheus",
    to: "grafana",
    type: "observability",
    label: "PromQL",
  },
  {
    id: "loki-grafana",
    from: "loki",
    to: "grafana",
    type: "observability",
    label: "LogQL",
  },
  {
    id: "tempo-grafana",
    from: "tempo",
    to: "grafana",
    type: "observability",
    label: "trace search",
  },
];

export const PAYMENT_FLOW: PaymentFlowStep[] = [
  {
    nodeId: "api-gateway",
    title: "Request accepted",
    detail:
      "The gateway validates the JWT, checks the rate limit and attaches a correlation ID.",
  },
  {
    nodeId: "payment-service",
    title: "Idempotency claimed",
    detail:
      "The idempotency key is reserved before the payment aggregate changes state.",
  },
  {
    nodeId: "payment-orchestrator",
    title: "Saga started",
    detail:
      "A persistent saga record is created for this payment and its next step.",
  },
  {
    nodeId: "provider-adapter",
    title: "Provider authorized",
    detail:
      "The adapter calls the sandbox provider with a strict timeout and normalized contract.",
  },
  {
    nodeId: "external-provider",
    title: "Authorization returned",
    detail:
      "The provider returns an authorization code. The outcome is recorded before continuing.",
  },
  {
    nodeId: "webhook-service",
    title: "Callback verified",
    detail:
      "Signature and replay checks confirm the provider event is new and authentic.",
  },
  {
    nodeId: "ledger-service",
    title: "Ledger posted",
    detail:
      "Balanced debit and credit entries are written as immutable journal records.",
  },
  {
    nodeId: "notification-service",
    title: "Merchant notified",
    detail:
      "A payment.succeeded event fans out to the notification consumer exactly once.",
  },
];

export const CONNECTION_META: Record<
  ConnectionType,
  { label: string; description: string; color: string; dash?: string }
> = {
  sync: {
    label: "Synchronous REST",
    description: "Request/response with a bounded timeout.",
    color: "#a1a1aa",
  },
  async: {
    label: "Asynchronous event",
    description: "Durable message through RabbitMQ.",
    color: "#f59e0b",
    dash: "5 5",
  },
  observability: {
    label: "Observability flow",
    description: "Traces, metrics and logs.",
    color: "#3b82f6",
    dash: "1 5",
  },
  data: {
    label: "Data access",
    description: "Database, cache or broker connection.",
    color: "#52525b",
    dash: "2 4",
  },
};

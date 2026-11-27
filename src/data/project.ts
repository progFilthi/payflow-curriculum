export interface ProjectFeature {
  title: string;
  description: string;
}

export const PROJECT_FEATURES: ProjectFeature[] = [
  {
    title: "Merchant management",
    description:
      "Onboarding, tenant metadata, hashed API keys and rotation without downtime.",
  },
  {
    title: "Payment orchestration",
    description:
      "A persistent saga across authorization, ledger posting and notification.",
  },
  {
    title: "Provider integration",
    description:
      "A sandbox provider behind an adapter with timeouts and normalized results.",
  },
  {
    title: "Financial ledger",
    description:
      "Immutable double-entry journal entries with enforced invariants.",
  },
  {
    title: "Refunds",
    description:
      "Full, partial and reversal refunds tied back to the original capture.",
  },
  {
    title: "Webhooks",
    description:
      "Signature verification, replay protection and exactly-once handling.",
  },
  {
    title: "Event-driven communication",
    description:
      "RabbitMQ topology with outbox publishing and inbox deduplication.",
  },
  {
    title: "Distributed observability",
    description:
      "Traces, metrics and logs correlated across every service boundary.",
  },
  {
    title: "Automated testing",
    description:
      "Testcontainers, WireMock and saga compensation scenarios.",
  },
  {
    title: "Deployment",
    description:
      "Multi-stage images, GitHub Actions and a documented deployment.",
  },
];

export const PORTFOLIO_BULLETS: string[] = [
  "Why the payment aggregate owns its state machine instead of exposing a generic status update.",
  "How the outbox closes the dual-write gap and why the inbox is still required.",
  "Where a saga compensates, where it reconciles, and why the difference matters.",
  "How one trace ID connects a gateway request to a provider callback in Grafana.",
];

export const REPOSITORY_TREE = `payflow/
├── services/
│   ├── api-gateway/
│   ├── config-server/
│   ├── discovery-server/
│   ├── identity-service/
│   ├── merchant-service/
│   ├── payment-service/
│   ├── payment-orchestrator/
│   ├── provider-adapter/
│   ├── ledger-service/
│   ├── refund-service/
│   ├── notification-service/
│   └── webhook-service/
├── platform/
│   ├── docker-compose.yml
│   ├── postgres/
│   └── observability/
│       ├── prometheus.yml
│       ├── grafana/
│       └── otel-collector.yml
├── docs/
│   ├── architecture.md
│   ├── payment-lifecycle.md
│   └── failure-modes.md
├── .github/
│   └── workflows/
│       └── ci.yml
└── README.md`;

export const PROJECT_NOTE =
  "This is the structure you build during the course. It is illustrative — no hosted demo, production deployment or repository metrics are implied.";

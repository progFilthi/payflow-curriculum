export interface EngineeringChallenge {
  id: string;
  index: number;
  title: string;
  scenario: string;
  question: string;
  resolution: string;
  patterns: string[];
  /** Curriculum module numbers where the problem is solved. */
  modules: number[];
  icon: "duplicate" | "timeout" | "broker" | "ledger" | "webhook" | "trace";
}

export const CHALLENGES: EngineeringChallenge[] = [
  {
    id: "duplicate-payment",
    index: 1,
    title: "Duplicate Payment",
    scenario:
      "A customer clicks Pay five times in two seconds. The browser retries once more after a timeout.",
    question: "How do we prevent duplicate charges?",
    resolution:
      "The API claims the idempotency key atomically before touching the payment aggregate. A duplicate request replays the stored response, and a concurrent duplicate receives a conflict instead of a second charge. The key is bound to a request fingerprint, so a different payload under the same key is rejected.",
    patterns: [
      "Idempotency keys",
      "Request fingerprinting",
      "Database uniqueness",
      "Stored responses",
    ],
    modules: [6, 8],
    icon: "duplicate",
  },
  {
    id: "provider-timeout",
    index: 2,
    title: "Provider Timeout",
    scenario:
      "The provider processes a payment, but the response never reaches our service.",
    question: "What happens next?",
    resolution:
      "The orchestrator never treats a timeout as a failure. It records an unknown outcome, schedules a reconciliation query by provider reference, and only compensates once the provider confirms the charge did not happen. A capture that did happen is adopted instead of refunded twice.",
    patterns: [
      "Bounded timeouts",
      "Reconciliation",
      "Saga recovery",
      "Idempotent provider calls",
    ],
    modules: [9, 10, 13],
    icon: "timeout",
  },
  {
    id: "broker-down",
    index: 3,
    title: "RabbitMQ Goes Down",
    scenario:
      "The database transaction commits, but the broker is unreachable when the publisher fires.",
    question: "How do we recover?",
    resolution:
      "The event is written to an outbox table inside the same transaction as the state change. A relay publishes pending rows when the broker returns. Consumers deduplicate through the inbox, so replaying the backlog never creates a second ledger posting or notification.",
    patterns: [
      "Transactional outbox",
      "Relay publisher",
      "Inbox deduplication",
      "At-least-once delivery",
    ],
    modules: [7, 8],
    icon: "broker",
  },
  {
    id: "ledger-failure",
    index: 4,
    title: "Ledger Failure",
    scenario:
      "Provider authorization succeeds, but ledger posting fails in the middle of the saga.",
    question: "How does the saga recover?",
    resolution:
      "The saga retries the posting with exponential backoff. If the ledger stays unavailable, it marks the payment for reconciliation and compensates the authorization through the provider. Postings are keyed by entry reference, so a retry can never double-post.",
    patterns: [
      "Saga compensation",
      "Retry with backoff",
      "Idempotent postings",
      "Reconciliation queue",
    ],
    modules: [9, 11, 13],
    icon: "ledger",
  },
  {
    id: "duplicate-webhook",
    index: 5,
    title: "Duplicate Webhook",
    scenario:
      "The provider delivers the same payment.succeeded webhook three times.",
    question: "How do we process it safely?",
    resolution:
      "Every delivery is signature-verified and recorded by provider event ID. The inbox rejects repeats before the handler runs, and the payment state machine ignores transitions that are already applied. Retries become harmless instead of dangerous.",
    patterns: [
      "Webhook signatures",
      "Replay protection",
      "Event ID deduplication",
      "State-machine guards",
    ],
    modules: [10, 8],
    icon: "webhook",
  },
  {
    id: "distributed-debugging",
    index: 6,
    title: "Distributed Debugging",
    scenario:
      "A payment fails in production. The request touched five services and two queues.",
    question: "How do we find the root cause?",
    resolution:
      "One trace ID follows the request from the gateway to the provider callback. Grafana links the failing span to Loki logs and payment metrics, narrowing the failure to a single timeout policy in minutes instead of guesswork across twelve log files.",
    patterns: [
      "Correlation IDs",
      "OpenTelemetry traces",
      "Structured logs",
      "Business metrics",
    ],
    modules: [3, 12],
    icon: "trace",
  },
];

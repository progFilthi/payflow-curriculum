export interface DashboardKpi {
  label: string;
  value: string;
  meta: string;
  tone?: "default" | "success" | "danger";
}

export interface VolumePoint {
  label: string;
  value: number;
}

export type PaymentStatus = "Succeeded" | "Processing" | "Failed" | "Refunded";

export interface StatusSlice {
  status: PaymentStatus;
  count: number;
  color: string;
}

export interface SamplePayment {
  id: string;
  merchant: string;
  amount: string;
  currency: string;
  status: PaymentStatus;
  provider: string;
  time: string;
}

export interface SampleMerchant {
  name: string;
  volume: string;
  payments: string;
}

export interface LifecycleStep {
  id: string;
  label: string;
  description: string;
}

export interface CompensationPath {
  id: string;
  label: string;
  steps: string[];
  note: string;
}

export const DEMO_KPIS: DashboardKpi[] = [
  {
    label: "Processed volume · 30d",
    value: "$1,284,930",
    meta: "+12.4% vs prior sample period",
  },
  {
    label: "Successful payments",
    value: "24,318",
    meta: "98.3% of attempts",
    tone: "success",
  },
  {
    label: "Failed payments",
    value: "412",
    meta: "1.7% of attempts",
    tone: "danger",
  },
  {
    label: "p95 authorization",
    value: "842 ms",
    meta: "Sandbox provider latency",
  },
];

export const DEMO_VOLUME: VolumePoint[] = [
  { label: "Nov 03", value: 62 },
  { label: "Nov 04", value: 71 },
  { label: "Nov 05", value: 58 },
  { label: "Nov 06", value: 84 },
  { label: "Nov 07", value: 92 },
  { label: "Nov 08", value: 76 },
  { label: "Nov 09", value: 88 },
  { label: "Nov 10", value: 97 },
  { label: "Nov 11", value: 81 },
  { label: "Nov 12", value: 104 },
  { label: "Nov 13", value: 96 },
  { label: "Nov 14", value: 118 },
  { label: "Nov 15", value: 109 },
  { label: "Nov 16", value: 124 },
];

export const DEMO_STATUS_DISTRIBUTION: StatusSlice[] = [
  { status: "Succeeded", count: 24318, color: "#22c55e" },
  { status: "Processing", count: 318, color: "#3b82f6" },
  { status: "Failed", count: 412, color: "#f87171" },
  { status: "Refunded", count: 96, color: "#71717a" },
];

export const DEMO_PAYMENTS: SamplePayment[] = [
  {
    id: "pay_9F2C1A",
    merchant: "Northwind Supply",
    amount: "248.00",
    currency: "USD",
    status: "Succeeded",
    provider: "SandboxPay",
    time: "2m ago",
  },
  {
    id: "pay_7B4E02",
    merchant: "Aperture Labs",
    amount: "1,200.00",
    currency: "USD",
    status: "Processing",
    provider: "SandboxPay",
    time: "3m ago",
  },
  {
    id: "pay_5D8A31",
    merchant: "Kite & Co.",
    amount: "89.50",
    currency: "EUR",
    status: "Succeeded",
    provider: "NorthBank",
    time: "4m ago",
  },
  {
    id: "pay_3C1F77",
    merchant: "Lumen Studio",
    amount: "2,450.00",
    currency: "USD",
    status: "Failed",
    provider: "SandboxPay",
    time: "6m ago",
  },
  {
    id: "pay_1A9D04",
    merchant: "Harbor Goods",
    amount: "320.00",
    currency: "GBP",
    status: "Refunded",
    provider: "NorthBank",
    time: "9m ago",
  },
];

export const DEMO_MERCHANTS: SampleMerchant[] = [
  { name: "Northwind Supply", volume: "$84,210", payments: "612 payments" },
  { name: "Aperture Labs", volume: "$63,480", payments: "288 payments" },
  { name: "Kite & Co.", volume: "$41,905", payments: "1,024 payments" },
];

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    id: "created",
    label: "Created",
    description: "Key claimed, amount and currency validated.",
  },
  {
    id: "pending",
    label: "Pending",
    description: "Persisted with an outbox event and saga reference.",
  },
  {
    id: "processing",
    label: "Processing",
    description: "Provider authorization in flight with a timeout.",
  },
  {
    id: "succeeded",
    label: "Succeeded",
    description: "Ledger posted and notification event queued.",
  },
];

export const COMPENSATION_PATHS: CompensationPath[] = [
  {
    id: "decline",
    label: "Provider decline",
    steps: ["Authorize", "Declined", "Mark failed", "Notify merchant"],
    note: "No ledger entry is written because no funds moved. The saga closes with a terminal failure and the idempotency record keeps the response replayable.",
  },
  {
    id: "timeout",
    label: "Provider timeout",
    steps: [
      "Authorize",
      "Outcome unknown",
      "Reconcile",
      "Adopt or void",
      "Resolve saga",
    ],
    note: "A timeout is not a failure. The orchestrator queries the provider by reference before deciding whether to capture, void or compensate.",
  },
  {
    id: "ledger",
    label: "Ledger failure",
    steps: [
      "Authorized",
      "Posting failed",
      "Retry backoff",
      "Compensate",
      "Alert",
    ],
    note: "Posting retries are keyed by entry reference. If the ledger remains unavailable, the authorization is compensated and the payment is queued for reconciliation.",
  },
];

export const PLATFORM_SPECS: Array<{ label: string; value: string }> = [
  { label: "Runtime", value: "Java 25 · Spring Boot" },
  { label: "Topology", value: "12 independently deployable services" },
  { label: "Messaging", value: "RabbitMQ · outbox + inbox" },
  { label: "State", value: "PostgreSQL · Redis" },
  { label: "Money", value: "Double-entry ledger" },
  { label: "Telemetry", value: "OpenTelemetry · Prometheus · Grafana" },
];

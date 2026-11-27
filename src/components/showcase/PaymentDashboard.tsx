import { ArrowDownRight, ArrowUpRight, Info } from "lucide-react";

import { PayFlowMark } from "@/components/shared/Logo";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  DEMO_KPIS,
  DEMO_MERCHANTS,
  DEMO_PAYMENTS,
  DEMO_STATUS_DISTRIBUTION,
  DEMO_VOLUME,
  type PaymentStatus,
} from "@/data/showcase";

const STATUS_STYLES: Record<
  PaymentStatus,
  { badge: "success" | "info" | "danger" | "default"; dot: string }
> = {
  Succeeded: { badge: "success", dot: "bg-success" },
  Processing: { badge: "info", dot: "bg-info" },
  Failed: { badge: "danger", dot: "bg-danger" },
  Refunded: { badge: "default", dot: "bg-faint" },
};

function StatusPill({ status }: { status: PaymentStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <Badge variant={style.badge} size="sm" className="normal-case tracking-normal">
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", style.dot)} />
      {status}
    </Badge>
  );
}

export function PaymentDashboard() {
  const maxVolume = Math.max(...DEMO_VOLUME.map((point) => point.value));
  const totalStatus = DEMO_STATUS_DISTRIBUTION.reduce(
    (total, slice) => total + slice.count,
    0,
  );

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/60 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <PayFlowMark className="size-6" />
          <span className="font-mono text-[11px] text-muted">
            payflow <span className="text-line-strong">/</span> console
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-faint sm:inline">
            demo merchant
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="accent" size="sm">
            Demo data
          </Badge>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
            sandbox
          </span>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {DEMO_KPIS.map((kpi) => (
          <div key={kpi.label} className="bg-card p-4 sm:p-5">
            <dt className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-faint">
              {kpi.label}
            </dt>
            <dd className="mt-2.5 font-mono text-xl tabular-nums tracking-tight text-ink sm:text-2xl">
              {kpi.value}
            </dd>
            <p
              className={cn(
                "mt-1.5 text-[11px]",
                kpi.tone === "success" && "text-success",
                kpi.tone === "danger" && "text-danger",
                (!kpi.tone || kpi.tone === "default") && "text-faint",
              )}
            >
              {kpi.tone === "success" ? (
                <ArrowUpRight aria-hidden="true" className="mr-1 inline size-3" />
              ) : null}
              {kpi.tone === "danger" ? (
                <ArrowDownRight aria-hidden="true" className="mr-1 inline size-3" />
              ) : null}
              {kpi.meta}
            </p>
          </div>
        ))}
      </dl>

      <div className="grid gap-px border-t border-line bg-line lg:grid-cols-3">
        <div className="bg-card p-4 sm:p-5 lg:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-sm font-medium text-ink">Transaction volume</h3>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                14 days · USD thousands
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              processed
            </span>
          </div>

          <div
            role="img"
            aria-label="Illustrative daily processed payment volume over fourteen days, trending upward from 62 to 124 thousand US dollars."
            className="mt-5 flex h-36 items-end gap-1.5 sm:h-40"
          >
            {DEMO_VOLUME.map((point, index) => (
              <div
                key={point.label}
                className="group relative flex h-full flex-1 items-end"
                title={`${point.label} — $${point.value}k (sample)`}
              >
                <div
                  className={cn(
                    "w-full rounded-t-[2px] transition-colors",
                    index === DEMO_VOLUME.length - 1
                      ? "bg-accent"
                      : "bg-line-strong group-hover:bg-accent/60",
                  )}
                  style={{
                    height: `${Math.max(10, (point.value / maxVolume) * 100)}%`,
                  }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
            <span>{DEMO_VOLUME[0].label}</span>
            <span>{DEMO_VOLUME[6].label}</span>
            <span>{DEMO_VOLUME[DEMO_VOLUME.length - 1].label}</span>
          </div>
        </div>

        <div className="bg-card p-4 sm:p-5">
          <h3 className="text-sm font-medium text-ink">Status distribution</h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
            last 30 sample days
          </p>

          <div
            className="mt-5 flex h-2 overflow-hidden rounded-full bg-line"
            role="img"
            aria-label="Sample payment status distribution: 96.7 percent succeeded, 1.3 percent processing, 1.6 percent failed, 0.4 percent refunded."
          >
            {DEMO_STATUS_DISTRIBUTION.map((slice) => (
              <div
                key={slice.status}
                style={{
                  width: `${(slice.count / totalStatus) * 100}%`,
                  backgroundColor: slice.color,
                }}
              />
            ))}
          </div>

          <ul className="mt-5 space-y-3">
            {DEMO_STATUS_DISTRIBUTION.map((slice) => (
              <li
                key={slice.status}
                className="flex items-center justify-between gap-3 text-xs"
              >
                <span className="flex items-center gap-2 text-muted">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: slice.color }}
                  />
                  {slice.status}
                </span>
                <span className="flex items-center gap-2 font-mono tabular-nums text-ink">
                  {slice.count.toLocaleString("en-US")}
                  <span className="text-[10px] text-faint">
                    {((slice.count / totalStatus) * 100).toFixed(1)}%
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-px border-t border-line bg-line lg:grid-cols-3">
        <div className="bg-card p-4 sm:p-5 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-medium text-ink">Processing activity</h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
              sample feed
            </span>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <caption className="sr-only">
                Illustrative recent payment activity. All values are sample
                data.
              </caption>
              <thead>
                <tr className="border-b border-line font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
                  <th scope="col" className="pb-2 font-normal">
                    Payment
                  </th>
                  <th scope="col" className="pb-2 text-right font-normal">
                    Amount
                  </th>
                  <th scope="col" className="pb-2 pl-3 font-normal">
                    Status
                  </th>
                  <th
                    scope="col"
                    className="hidden pb-2 pl-3 font-normal md:table-cell"
                  >
                    Provider
                  </th>
                  <th
                    scope="col"
                    className="hidden pb-2 text-right font-normal sm:table-cell"
                  >
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {DEMO_PAYMENTS.map((payment) => (
                  <tr
                    key={payment.id}
                    className="border-b border-line/50 last:border-b-0"
                  >
                    <td className="py-2.5 pr-2">
                      <span className="block font-mono text-[11px] text-ink">
                        {payment.id}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-faint">
                        {payment.merchant}
                      </span>
                    </td>
                    <td className="py-2.5 text-right font-mono tabular-nums text-ink">
                      {payment.amount}
                      <span className="ml-1 text-[9px] text-faint">
                        {payment.currency}
                      </span>
                    </td>
                    <td className="py-2.5 pl-3">
                      <StatusPill status={payment.status} />
                    </td>
                    <td className="hidden py-2.5 pl-3 font-mono text-[10px] text-muted md:table-cell">
                      {payment.provider}
                    </td>
                    <td className="hidden py-2.5 text-right font-mono text-[10px] text-faint sm:table-cell">
                      {payment.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card p-4 sm:p-5">
          <h3 className="text-sm font-medium text-ink">Top merchants</h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
            sample merchants
          </p>
          <ul className="mt-4 space-y-3.5">
            {DEMO_MERCHANTS.map((merchant, index) => (
              <li key={merchant.name} className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-2.5">
                  <span className="mt-0.5 font-mono text-[10px] text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs text-ink">{merchant.name}</p>
                    <p className="mt-0.5 font-mono text-[10px] text-faint">
                      {merchant.payments}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
                  {merchant.volume}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-line/70 pt-3">
            <p className="flex items-start gap-2 text-[10px] leading-relaxed text-faint">
              <Info aria-hidden="true" className="mt-0.5 size-3 shrink-0" />
              Illustrative interface. Figures are sample data, not live
              transactions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

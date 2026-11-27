import { CONNECTION_META, type ConnectionType } from "@/data/architecture";
import { cn } from "@/lib/utils";

const ORDER: ConnectionType[] = ["sync", "async", "observability", "data"];

export function ArchitectureLegend({ className }: { className?: string }) {
  return (
    <ul
      aria-label="Architecture line legend"
      className={cn("flex flex-wrap items-center gap-x-5 gap-y-2", className)}
    >
      {ORDER.map((type) => {
        const meta = CONNECTION_META[type];
        return (
          <li
            key={type}
            className="flex items-center gap-2 text-[10px] text-muted"
            title={meta.description}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 26 8"
              className="h-2 w-[26px] shrink-0"
            >
              <line
                x1="0"
                y1="4"
                x2="26"
                y2="4"
                stroke={meta.color}
                strokeWidth={type === "observability" ? 2 : 1.4}
                strokeDasharray={meta.dash}
                strokeLinecap={type === "observability" ? "round" : "butt"}
              />
            </svg>
            <span>{meta.label}</span>
          </li>
        );
      })}
      <li className="flex items-center gap-2 text-[10px] text-muted">
        <svg aria-hidden="true" viewBox="0 0 26 12" className="h-3 w-[26px] shrink-0">
          <rect
            x="1"
            y="1"
            width="24"
            height="10"
            rx="2"
            fill="none"
            stroke="#71717a"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        </svg>
        <span>External system</span>
      </li>
    </ul>
  );
}

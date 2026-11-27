import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function PayFlowMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("size-8", className)}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="7"
        fill="#151519"
        stroke="#3f3f46"
        strokeWidth="1"
      />
      <path
        d="M10 9.5h7.25a4.25 4.25 0 0 1 0 8.5H10"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M10 18v5.5"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M21.5 21.5h4"
        fill="none"
        stroke="#a1a1aa"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <PayFlowMark />
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
            PayFlow
          </span>
          <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.22em] text-faint">
            Masterclass
          </span>
        </span>
      ) : null}
    </span>
  );
}

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  headingId?: string;
  className?: string;
  children?: React.ReactNode;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  headingId,
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-3xl">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span className="text-accent">{index}</span>
          <span aria-hidden="true" className="h-px w-7 bg-line-strong" />
          <span>{eyebrow}</span>
        </div>
        <h2
          id={headingId}
          className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[44px]"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]">
            {description}
          </p>
        ) : null}
      </div>
      {children ? <div className="shrink-0">{children}</div> : null}
    </div>
  );
}

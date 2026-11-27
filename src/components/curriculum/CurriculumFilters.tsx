"use client";

import { Search, X } from "lucide-react";

import {
  CATEGORY_FILTERS,
  type CurriculumCategory,
} from "@/data/curriculum";
import { cn, formatHours } from "@/lib/utils";

interface CurriculumFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  category: "all" | CurriculumCategory;
  onCategoryChange: (value: "all" | CurriculumCategory) => void;
  resultCount: number;
  resultHours: number;
  onClear: () => void;
}

export function CurriculumFilters({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  resultCount,
  resultHours,
  onClear,
}: CurriculumFiltersProps) {
  const isFiltered = query.trim().length > 0 || category !== "all";

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint"
          />
          <input
            type="text"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search modules or topics…"
            aria-label="Search modules by title or topic"
            className="h-10 w-full rounded-md border border-line bg-surface pl-9 pr-9 text-sm text-ink placeholder:text-faint transition-colors hover:border-line-strong focus:border-accent/60 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded text-faint transition-colors hover:bg-white/5 hover:text-ink"
            >
              <X aria-hidden="true" className="size-3.5" />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filter modules by category"
          className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 py-1"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = category === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(filter.value)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors",
                  isActive
                    ? "border-accent/40 bg-accent/10 text-accent"
                    : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink",
                )}
              >
                {filter.label}
                <span
                  className={cn(
                    "font-mono text-[9px]",
                    isActive ? "text-accent/70" : "text-faint",
                  )}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-3">
        <p
          aria-live="polite"
          className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint"
        >
          {resultCount === 0
            ? "No modules match"
            : `${resultCount} ${
                resultCount === 1 ? "module" : "modules"
              } · ${formatHours(resultHours)}`}
          {query.trim() ? (
            <span className="normal-case tracking-normal text-muted">
              {" "}
              for “{query.trim()}”
            </span>
          ) : null}
        </p>
        {isFiltered ? (
          <button
            type="button"
            onClick={onClear}
            className="text-[11px] text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            Clear filters
          </button>
        ) : null}
      </div>
    </div>
  );
}

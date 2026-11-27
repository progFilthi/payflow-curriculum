
"use client";

import { SearchX } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { CurriculumFilters } from "@/components/curriculum/CurriculumFilters";
import { CurriculumProgress } from "@/components/curriculum/CurriculumProgress";
import { ModuleAccordion } from "@/components/curriculum/ModuleAccordion";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CURRICULUM,
  TOTAL_HOURS,
  TOTAL_MODULES,
  type CurriculumCategory,
} from "@/data/curriculum";
import { useSafeReducedMotion } from "@/lib/motion";
import { formatHours, padNumber } from "@/lib/utils";

export function CurriculumSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | CurriculumCategory>("all");
  const [openNumber, setOpenNumber] = useState<number | null>(null);
  const reduceMotion = useSafeReducedMotion();

  const filteredModules = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return CURRICULUM.filter((module) => {
      const matchesCategory =
        category === "all" || module.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      return (
        module.title.toLowerCase().includes(normalized) ||
        module.topics.some((topic) =>
          topic.toLowerCase().includes(normalized),
        ) ||
        module.summary.toLowerCase().includes(normalized) ||
        padNumber(module.number) === normalized
      );
    });
  }, [category, query]);

  const filteredHours = filteredModules.reduce(
    (total, module) => total + module.duration,
    0,
  );

  const activeNumber =
    openNumber !== null &&
    filteredModules.some((module) => module.number === openNumber)
      ? openNumber
      : null;

  useEffect(() => {
    function syncFromHash() {
      const match = window.location.hash.match(/^#module-(\d{2})$/);
      if (!match) return;

      const number = Number(match[1]);
      if (!CURRICULUM.some((module) => module.number === number)) return;

      setCategory("all");
      setQuery("");
      setOpenNumber(number);

      window.setTimeout(() => {
        document
          .getElementById(`module-${match[1]}`)
          ?.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "start",
          });
      }, 100);
    }

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [reduceMotion]);

  function clearFilters() {
    setCategory("all");
    setQuery("");
  }

  function toggleModule(moduleNumber: number) {
    setOpenNumber((current) =>
      current === moduleNumber ? null : moduleNumber,
    );
  }

  function openFromProgress(moduleNumber: number) {
    const isOpening = openNumber !== moduleNumber;

    if (
      !filteredModules.some((module) => module.number === moduleNumber)
    ) {
      setCategory("all");
      setQuery("");
    }

    setOpenNumber(isOpening ? moduleNumber : null);

    if (isOpening) {
      window.setTimeout(() => {
        document
          .getElementById(`module-${padNumber(moduleNumber)}`)
          ?.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "start",
          });
      }, 120);
    }
  }

  return (
    <section
      id="curriculum"
      aria-labelledby="curriculum-heading"
      className="border-b border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Interactive curriculum"
            headingId="curriculum-heading"
            title="23 hours, sequenced like a real build."
            description="Fifteen modules, each ending with something that runs. Filter by discipline, search for a pattern, or open a module to see its full lesson outline."
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" size="md">
                {TOTAL_MODULES} modules
              </Badge>
              <Badge variant="outline" size="md">
                {formatHours(TOTAL_HOURS)} total
              </Badge>
            </div>
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.04} className="mt-8">
          <CurriculumProgress
            modules={CURRICULUM}
            activeNumber={activeNumber}
            onSelect={openFromProgress}
          />
        </Reveal>

        <Reveal delay={0.06}>
          <CurriculumFilters
            query={query}
            onQueryChange={setQuery}
            category={category}
            onCategoryChange={setCategory}
            resultCount={filteredModules.length}
            resultHours={filteredHours}
            onClear={clearFilters}
          />
        </Reveal>

        {filteredModules.length > 0 ? (
          <div className="mt-5 overflow-hidden rounded-xl border border-line bg-card">
            {filteredModules.map((module) => (
              <ModuleAccordion
                key={module.id}
                module={module}
                isOpen={activeNumber === module.number}
                onToggle={toggleModule}
              />
            ))}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-card px-6 py-14 text-center">
            <SearchX
              aria-hidden="true"
              className="size-6 text-faint"
              strokeWidth={1.5}
            />
            <h3 className="mt-4 text-sm font-medium text-ink">
              No modules match your filters
            </h3>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted">
              Try a different topic, or reset the search to see all fifteen
              modules.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-5"
              onClick={clearFilters}
            >
              Clear filters
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}

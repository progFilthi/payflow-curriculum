"use client";

import { Menu, X, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { MobileMenu, type NavLink } from "@/components/navigation/MobileMenu";
import { Logo } from "@/components/shared/Logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const LINKS: NavLink[] = [
  { label: "Overview", href: "#overview", id: "overview" },
  { label: "Curriculum", href: "#curriculum", id: "curriculum" },
  { label: "Architecture", href: "#architecture", id: "architecture" },
  { label: "Tech Stack", href: "#tech-stack", id: "tech-stack" },
  { label: "Final Project", href: "#final-project", id: "final-project" },
];

const OBSERVED_SECTIONS = LINKS.map((link) => link.id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("overview");
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id),
    ).filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) return;

    let frame = 0;

    function update() {
      frame = 0;

      const marker = window.innerHeight * 0.35;
      let current = sections[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) {
          current = section.id;
        }
      }

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8;

      if (atBottom) current = sections[sections.length - 1].id;

      setActiveId(current);
    }

    function schedule() {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    }

    frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    function onResize() {
      if (window.innerWidth >= 1024) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#overview"
          className="rounded-sm outline-offset-4"
          aria-label="PayFlow Masterclass — back to top"
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className="relative inline-flex h-8 items-center rounded px-3 text-[13px] text-muted transition-colors hover:text-ink aria-[current=true]:text-ink"
                  >
                    {link.label}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <Badge
            variant="default"
            size="md"
            className="hidden sm:inline-flex"
            aria-label="Course duration: 23 hours"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-accent"
            />
            23 hours
          </Badge>
          <Button
            size="md"
            className="hidden sm:inline-flex"
            onClick={() =>
              document
                .getElementById("curriculum")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          >
            Explore Curriculum
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Button>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-10 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-line-strong lg:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <MobileMenu
        open={open}
        onClose={() => {
          setOpen(false);
          toggleRef.current?.focus();
        }}
        links={LINKS}
        activeId={activeId}
      />
    </header>
  );
}

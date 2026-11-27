
"use client";

import { AnimatePresence, motion } from "motion/react";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSafeReducedMotion } from "@/lib/motion";

export interface NavLink {
  label: string;
  href: string;
  id: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
  activeId: string;
}

export function MobileMenu({
  open,
  onClose,
  links,
  activeId,
}: MobileMenuProps) {
  const reduceMotion = useSafeReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const firstLink = panelRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          className="absolute inset-x-0 top-full border-b border-line bg-canvas/95 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="px-5 py-4 sm:px-8">
            <ul className="flex flex-col">
              {links.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={onClose}
                      aria-current={isActive ? "true" : undefined}
                      className="flex items-center justify-between border-b border-line/60 py-3.5 text-[15px] text-muted transition-colors hover:text-ink aria-[current=true]:text-ink"
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-accent"
                        />
                      ) : (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 text-faint"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 flex flex-col gap-3">
              <Badge variant="accent" size="md" className="w-fit">
                23 hours · 15 modules
              </Badge>
              <Button
                size="lg"
                className="w-full"
                onClick={() => {
                  onClose();
                  document
                    .getElementById("curriculum")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                Explore Curriculum
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

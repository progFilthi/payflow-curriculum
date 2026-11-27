"use client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Reduced-motion preference that is safe for server rendering.
 *
 * Motion's `useReducedMotion` can return `true` on the very first client
 * render, while the server rendered with `false`. Branching `initial` styles
 * on it therefore causes a hydration mismatch for users who ask their OS to
 * reduce motion. This hook reports `false` until after hydration, then the
 * real preference, so server and client markup always agree.
 */
export function useSafeReducedMotion() {
  const prefersReducedMotion = useReducedMotion();
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  return Boolean(hydrated && prefersReducedMotion);
}

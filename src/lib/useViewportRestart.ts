"use client";

import { useEffect, useRef } from "react";

/**
 * Triggers `onEnter` immediately whenever the observed element transitions from
 * outside the viewport into view (edge-triggered intersection restart).
 */
export function useViewportRestart(
  ref: React.RefObject<HTMLElement | null>,
  onEnter: () => void,
  threshold = 0.08
) {
  const wasIntersectingRef = useRef(false);
  const callbackRef = useRef(onEnter);
  callbackRef.current = onEnter;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !wasIntersectingRef.current) {
            wasIntersectingRef.current = true;
            callbackRef.current();
          } else if (!entry.isIntersecting) {
            wasIntersectingRef.current = false;
          }
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);
}

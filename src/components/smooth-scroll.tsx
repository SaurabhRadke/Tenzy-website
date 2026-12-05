"use client";

import { useEffect } from "react";
import "lenis/dist/lenis.css";

// Smooth wheel scrolling for mouse and trackpad users. Lenis moves the real scroll position, so sticky sections,
// the scroll effects and crawlers behave as before. Phones scroll natively and never download it.
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let destroy: (() => void) | undefined;
    let cancelled = false;
    import("lenis")
      .then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          autoRaf: true,
          anchors: true,
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
          respectReducedMotion: true,
        });
        destroy = () => lenis.destroy();
      })
      .catch((error) => console.error("Smooth scrolling unavailable", error));
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);
  return null;
}

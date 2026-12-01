"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import "lenis/dist/lenis.css";

// Smooth wheel scrolling for the whole site. Lenis moves the real scroll position, so sticky sections, the scroll
// effects and crawlers behave as before. Visitors who ask for reduced motion keep normal scrolling.
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });
    return () => lenis.destroy();
  }, []);
  return null;
}

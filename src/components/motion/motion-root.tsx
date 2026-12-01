"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// One scroll engine for the whole site, driven by data attributes so pages stay Server Components:
//   data-reveal            fades/masks in once it enters the viewport (adds .is-in)
//   data-count="1800"      counts up to the number when visible (data-prefix / data-suffix kept around it)
//   data-parallax="0.15"   drifts at a different speed from the page (sets --py)
//   data-scrub             words light up as it scrolls through the middle of the screen (sets --p)
//   data-story             pinned phone story: marks the active [data-step] (sets data-active)
//   data-hscroll           a pinned row that moves sideways while the page scrolls down
//   .magnetic              buttons lean slightly towards the pointer
// Content is fully visible without JavaScript and with reduced motion: hidden states only apply under html.js.

const REVEAL_MARGIN = "0px 0px -12% 0px";
const COUNT_MS = 1400;
const HSCROLL_MIN_WIDTH = 900;
const HEADER_HIDE_AFTER = 160;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const decimals = Number(el.dataset.decimals ?? 0);
  const prefix = el.dataset.prefix ?? "";
  const suffix = el.dataset.suffix ?? "";
  const fmt = (n: number) => `${prefix}${n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  const start = performance.now();
  const tick = (now: number) => {
    const t = clamp((now - start) / COUNT_MS);
    el.textContent = fmt(target * easeOut(t));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function observeReveals(still: boolean) {
  const items = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in), [data-count]:not(.is-counted)");
  if (still || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in", "is-counted"));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        if (el.dataset.count !== undefined && !el.classList.contains("is-counted")) {
          el.classList.add("is-counted");
          countUp(el);
        }
        el.classList.add("is-in");
        io.unobserve(el);
      }
    },
    { rootMargin: REVEAL_MARGIN, threshold: 0.12 },
  );
  items.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

function sizeHScroll(section: HTMLElement) {
  const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
  if (!track) return;
  if (window.innerWidth < HSCROLL_MIN_WIDTH) {
    section.style.removeProperty("height");
    section.classList.remove("is-pinned");
    return;
  }
  const distance = Math.max(0, track.scrollWidth - track.clientWidth);
  section.style.height = `${window.innerHeight + distance}px`;
  section.dataset.distance = String(distance);
  section.classList.add("is-pinned");
}

function onScrollFrame(header: HTMLElement | null, last: { y: number }) {
  const y = window.scrollY;
  const vh = window.innerHeight;
  const root = document.documentElement;
  root.style.setProperty("--page-progress", String(clamp(y / Math.max(1, root.scrollHeight - vh))));

  if (header) {
    header.dataset.scrolled = String(y > 8);
    const goingDown = y > last.y + 4;
    const goingUp = y < last.y - 4;
    if (goingDown && y > HEADER_HIDE_AFTER) header.dataset.hidden = "true";
    else if (goingUp || y < HEADER_HIDE_AFTER) header.dataset.hidden = "false";
  }
  last.y = y;

  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const speed = Number(el.dataset.parallax) || 0.1;
    el.style.setProperty("--py", `${((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1)}px`);
  });

  document.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--p", clamp((vh * 0.85 - r.top) / (vh * 0.6 + r.height * 0.5)).toFixed(3));
  });

  document.querySelectorAll<HTMLElement>("[data-story]").forEach((story) => {
    const steps = story.querySelectorAll<HTMLElement>("[data-step]");
    let active = 0;
    steps.forEach((s, i) => {
      if (s.getBoundingClientRect().top < vh * 0.55) active = i;
    });
    if (story.dataset.active !== String(active)) story.dataset.active = String(active);
  });

  document.querySelectorAll<HTMLElement>("[data-hscroll].is-pinned").forEach((section) => {
    const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
    const distance = Number(section.dataset.distance) || 0;
    if (!track || !distance) return;
    const progress = clamp(-section.getBoundingClientRect().top / distance);
    track.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px,0,0)`;
    section.style.setProperty("--hp", progress.toFixed(3));
  });
}

function magnetic(still: boolean) {
  if (still || !window.matchMedia("(pointer: fine)").matches) return () => {};
  const move = (e: PointerEvent) => {
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(".magnetic");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
    el.style.setProperty("--my", `${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`);
  };
  const leave = (e: PointerEvent) => {
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(".magnetic");
    if (el && !el.contains(e.relatedTarget as Node | null)) {
      el.style.setProperty("--mx", "0px");
      el.style.setProperty("--my", "0px");
    }
  };
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerout", leave, { passive: true });
  return () => {
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerout", leave);
  };
}

export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const still = reducedMotion();
    const stopReveals = observeReveals(still);
    const stopMagnetic = magnetic(still);
    const header = document.querySelector<HTMLElement>(".site-header");
    const last = { y: window.scrollY };
    const hscrolls = still ? [] : Array.from(document.querySelectorAll<HTMLElement>("[data-hscroll]"));

    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        onScrollFrame(header, last);
      });
    };
    const resize = () => {
      hscrolls.forEach(sizeHScroll);
      schedule();
    };

    resize();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    document.documentElement.classList.add("motion-ready");
    return () => {
      stopReveals();
      stopMagnetic();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
    };
  }, [pathname]);

  return null;
}

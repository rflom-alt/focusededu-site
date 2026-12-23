"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Site-wide smooth inertia scroll (Lenis) wired into GSAP's ticker so
 * ScrollTrigger reads Lenis's scroll position. Canonical integration per
 * MOTION-NOTES.md §4. Falls back to native scroll under prefers-reduced-motion.
 * Also upgrades in-page anchor clicks to eased scrolls with a header offset.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return; // native scroll, no Lenis

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Recompute pinned/scrubbed trigger positions once fonts + images settle —
    // they change layout heights and would otherwise leave pins misaligned.
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);

    // Eased anchor navigation, clearing the fixed header.
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      const hash = anchor?.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        // Lenis already leaves room for the page's scroll-padding AND the
        // target's scroll-margin. Keep the larger one, not the sum.
        const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        lenis.scrollTo(el as HTMLElement, {
          offset: pad + margin - Math.max(pad, margin, 88),
        });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // On route change, start the new page at the top — Lenis otherwise keeps the
  // previous scroll position and defeats Next's default scroll-to-top. Honor
  // in-page anchors (e.g. /our-impact#connect) by leaving the hash scroll alone.
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}

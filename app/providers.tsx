"use client";
import { ReactNode, useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

const EASE = "expo.out";

/** Arms [data-reveal] elements once per page. Content stays visible if JS or motion is off. */
function armReveals() {
  const els = gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-revealed])");
  if (!els.length) return () => {};
  const triggers = ScrollTrigger.batch(els, {
    start: "top 88%",
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: EASE,
        stagger: 0.06,
        overwrite: true,
        onComplete: () => batch.forEach((el) => el.setAttribute("data-revealed", "")),
      });
    },
  });
  return () => triggers.forEach((t) => t.kill());
}

export default function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // One clock: Lenis is driven by GSAP's ticker, and ScrollTrigger listens to Lenis.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    if (pathname?.startsWith("/admin")) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, [pathname]);

  // Reveal choreography, re-armed on every route.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const root = document.documentElement;
    root.classList.add("is-armed");
    let cleanup = () => {};
    // Wait a frame so client components have mounted their content.
    const id = gsap.delayedCall(0.05, () => {
      cleanup = armReveals();
      ScrollTrigger.refresh();
    });
    // Late-arriving data (fetched lists) gets armed too.
    let pending: gsap.core.Tween | null = null;
    const mo = new MutationObserver(() => {
      pending?.kill();
      pending = gsap.delayedCall(0.12, () => {
        cleanup();
        cleanup = armReveals();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      id.kill();
      pending?.kill();
      mo.disconnect();
      cleanup();
    };
  }, [pathname]);

  return <>{children}</>;
}

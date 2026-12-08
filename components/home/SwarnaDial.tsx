"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MONTHS_ROTARY, parseEventDate, rotaryYear, rotarySlot } from "@/components/shared/Swarna";

gsap.registerPlugin(ScrollTrigger);

type Marker = { id: number; title: string; href: string; angle: number; month: string; type: string };

const SIZE = 600;
const C = SIZE / 2;
const R_RING = 262; // marker orbit
const R_LABEL = 236; // month labels
const R_WINDOW = 196; // video window
const IDLE_DEG_PER_SEC = 1.2; // one turn every 5 minutes

function polar(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
}

/**
 * The Swarna dial: the current Rotary year (July to June) as a gold wheel.
 * Real projects sit on their month. A fixed hand at 12 o'clock reads out the
 * project under it; scroll and a slow idle drift turn the dial (one clock: gsap.ticker).
 */
export default function SwarnaDial() {
  const [projects, setProjects] = useState<any[]>([]);
  const ringRef = useRef<SVGGElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLAnchorElement>(null);
  const readoutMonthRef = useRef<HTMLSpanElement>(null);
  const readoutTitleRef = useRef<HTMLSpanElement>(null);
  const year = useMemo(() => rotaryYear(), []);

  useEffect(() => {
    fetch(`/api/projects?t=${Date.now()}`)
      .then((r) => r.json())
      .then((data) => Array.isArray(data) && setProjects(data))
      .catch(() => {});
  }, []);

  const markers: Marker[] = useMemo(() => {
    const start = new Date(year.start, 6, 1).getTime();
    const end = new Date(year.start + 1, 6, 1).getTime();
    return projects
      .filter(
        (p) =>
          ["project", "event", "award"].includes(p.type) &&
          !["trash", "draft"].includes(p.status) &&
          (p.category || "").toUpperCase() !== "SYSTEM"
      )
      .map((p) => ({ p, d: parseEventDate(p) }))
      .filter(({ d }) => d && d.getTime() >= start && d.getTime() < end)
      .map(({ p, d }) => {
        const slot = rotarySlot(d!);
        const dayFrac = (d!.getDate() - 1) / 31;
        return {
          id: p.id,
          title: (p.title || "").trim(),
          href: p.type === "award" ? `/awards/${p.slug}` : `/projects/${p.slug}`,
          angle: (slot + dayFrac) * 30,
          month: MONTHS_ROTARY[slot],
          type: p.type,
        };
      })
      .sort((a, b) => a.angle - b.angle);
  }, [projects, year.start]);

  // Where "today" sits on the dial; the dial starts with today under the hand.
  const todayAngle = useMemo(() => {
    const d = new Date();
    return (rotarySlot(d) + (d.getDate() - 1) / 31) * 30;
  }, []);

  useEffect(() => {
    const ring = ringRef.current;
    const root = rootRef.current;
    if (!ring || !root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let scrollDeg = 0;
    let idleDeg = 0;
    let shown = -1;
    let visible = true;
    const base = -todayAngle;

    const updateReadout = (rotation: number) => {
      if (!markers.length) return;
      // Angle of the dial currently under the hand (12 o'clock).
      const under = (((-rotation) % 360) + 360) % 360;
      let best = 0;
      let bestDist = Infinity;
      markers.forEach((m, i) => {
        const dist = Math.min(Math.abs(m.angle - under), 360 - Math.abs(m.angle - under));
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      const underMonth = MONTHS_ROTARY[Math.floor(under / 30) % 12];
      const key = best * 100 + Math.floor(under / 30);
      if (key === shown) return;
      shown = key;
      const m = markers[best];
      if (readoutMonthRef.current) readoutMonthRef.current.textContent = underMonth;
      if (readoutTitleRef.current) readoutTitleRef.current.textContent = `${m.month}: ${m.title}`;
      if (readoutRef.current) readoutRef.current.setAttribute("href", m.href);
    };

    const setRot = gsap.quickSetter(ring, "rotation", "deg");
    gsap.set(ring, { svgOrigin: `${C} ${C}` });

    if (reduce) {
      setRot(base);
      updateReadout(base);
      return;
    }

    // Intro: the dial turns into place and settles.
    const intro = { v: -50, s: 0.92 };
    gsap.set(ring, { scale: 0.92 });
    const introTween = gsap.to(intro, {
      v: 0,
      s: 1,
      duration: 1.8,
      ease: "expo.out",
      onUpdate: () => gsap.set(ring, { scale: intro.s }),
    });

    const st = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => (scrollDeg = self.progress * 150),
    });
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(root);

    const tick = (_t: number, dt: number) => {
      if (!visible) return;
      idleDeg += (IDLE_DEG_PER_SEC * dt) / 1000;
      const rotation = base + intro.v + scrollDeg + idleDeg;
      setRot(rotation);
      updateReadout(rotation);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      introTween.kill();
      st.kill();
      io.disconnect();
    };
  }, [markers, todayAngle]);

  const ticks = Array.from({ length: 120 }, (_, i) => i);

  return (
    <div ref={rootRef} className="relative w-full max-w-[min(620px,88vw)] aspect-square mx-auto">
      {/* Open window: the hero's background film shows through the centre of the dial. */}
      <div
        aria-hidden="true"
        className="absolute rounded-full ring-1 ring-white/10 bg-[radial-gradient(circle,transparent_60%,rgba(11,31,69,0.35)_100%)]"
        style={{
          inset: `${((C - R_WINDOW) / SIZE) * 100}%`,
        }}
      />

      {/* The dial */}
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <g ref={ringRef}>
          <circle cx={C} cy={C} r={R_RING + 22} fill="none" stroke="rgba(247,168,27,0.35)" strokeWidth="1" />
          <circle cx={C} cy={C} r={R_RING} fill="none" stroke="#F7A81B" strokeWidth="1.5" />
          <circle cx={C} cy={C} r={R_WINDOW + 6} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          {ticks.map((i) => {
            const major = i % 10 === 0;
            const a = polar(R_RING + 22, i * 3);
            const b = polar(R_RING + (major ? 6 : 14), i * 3);
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={major ? "#F7A81B" : "rgba(247,168,27,0.45)"}
                strokeWidth={major ? 2 : 1}
              />
            );
          })}
          {MONTHS_ROTARY.map((m, i) => {
            const p = polar(R_LABEL, i * 30 + 15);
            return (
              <text
                key={m}
                x={p.x}
                y={p.y}
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${i * 30 + 15} ${p.x} ${p.y})`}
                className="fill-white/80"
                style={{ font: "600 13px var(--font-text), sans-serif", letterSpacing: "0.08em" }}
              >
                {m.toUpperCase()}
              </text>
            );
          })}
          {markers.map((m) => {
            const p = polar(R_RING, m.angle);
            return (
              <g key={m.id}>
                <circle cx={p.x} cy={p.y} r={m.type === "award" ? 5 : 7} fill={m.type === "award" ? "#fff" : "#F7A81B"} />
                <circle cx={p.x} cy={p.y} r={12} fill="none" stroke="rgba(247,168,27,0.4)" />
              </g>
            );
          })}
        </g>
        {/* The fixed hand at 12 o'clock */}
        <path d={`M ${C} ${C - R_RING - 34} l -9 -16 h 18 z`} fill="#F7A81B" />
        <line x1={C} y1={C - R_RING - 30} x2={C} y2={C - R_RING + 10} stroke="#F7A81B" strokeWidth="2" />
      </svg>

      {/* Readout: the project under the hand */}
      <Link
        ref={readoutRef}
        href={markers[0]?.href || "/projects"}
        className="group absolute left-1/2 -translate-x-1/2 -top-[4.75rem] sm:-top-20 w-[min(22rem,80vw)] text-center"
      >
        <span className="block label text-brand-gold">
          <span ref={readoutMonthRef}>{markers.length ? "" : "This year"}</span>
          <span className="text-white/60"> under the hand, nearest mark</span>
        </span>
        <span
          ref={readoutTitleRef}
          className="block mt-1 font-display font-semibold text-white text-[15px] leading-snug truncate underline decoration-white/0 underline-offset-4 transition-[text-decoration-color] duration-300 group-hover:decoration-brand-gold"
        >
          {markers.length ? "" : "Projects of the Rotary year"}
        </span>
      </Link>

      <p className="sr-only">
        {markers.length} projects, events and awards so far in the {year.label} Rotary year.
      </p>
    </div>
  );
}

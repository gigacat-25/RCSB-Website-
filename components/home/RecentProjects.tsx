"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { Roll, Hand, fixImageUrl, parseEventDate } from "@/components/shared/Swarna";

const MONTH_FMT = new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric" });

export default function RecentProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch(`/api/projects?t=${new Date().getTime()}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(
            data
              .filter(
                (p: any) =>
                  p.type !== "blog" &&
                  p.type !== "award" &&
                  p.type !== "system_setting" &&
                  (p.category || "").toUpperCase() !== "SYSTEM" &&
                  p.status !== "trash" &&
                  p.status !== "draft"
              )
              .slice(0, 6)
          );
        } else {
          setProjects([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch recent projects:", err);
        setLoading(false);
      });
  }, []);

  // Floating preview that follows the pointer (desktop, fine pointer, motion allowed).
  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    gsap.set(preview, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(preview, "x", { duration: 0.7, ease: "expo.out" });
    const yTo = gsap.quickTo(preview, "y", { duration: 0.7, ease: "expo.out" });
    const rTo = gsap.quickTo(preview, "rotation", { duration: 0.9, ease: "expo.out" });
    let lastX = 0;

    const move = (e: PointerEvent) => {
      const rect = list.getBoundingClientRect();
      const x = e.clientX - rect.left;
      xTo(x);
      yTo(e.clientY - rect.top);
      rTo(gsap.utils.clamp(-8, 8, (x - lastX) * 0.6));
      lastX = x;
    };
    list.addEventListener("pointermove", move);
    return () => list.removeEventListener("pointermove", move);
  }, [projects.length]);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    gsap.to(preview, {
      autoAlpha: active === null ? 0 : 1,
      scale: active === null ? 0.85 : 1,
      duration: 0.6,
      ease: "expo.out",
    });
  }, [active]);

  return (
    <section aria-labelledby="recent-title" className="py-24 md:py-36 bg-brand-ground relative">
      <div className="container-custom max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="lg:col-span-8">
            <p className="label text-brand-muted mb-5">Latest projects</p>
            <h2 id="recent-title" className="display-l !text-brand-ink">
              Recent contributions to <span className="italic font-normal text-brand-blue">our community.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link href="/projects" className="btn btn-ink">
              <Roll>Explore Portfolio</Roll>
            </Link>
          </div>
        </div>

        <div ref={listRef} className="relative" onPointerLeave={() => setActive(null)}>
          {loading ? (
            <ul className="divide-y divide-[rgba(11,31,69,0.12)] border-y border-[rgba(11,31,69,0.12)]" aria-busy="true">
              {[0, 1, 2, 3].map((n) => (
                <li key={n} className="py-7 flex gap-6 animate-pulse">
                  <span className="h-4 w-20 bg-[rgba(11,31,69,0.08)] rounded" />
                  <span className="h-6 flex-1 max-w-md bg-[rgba(11,31,69,0.08)] rounded" />
                </li>
              ))}
            </ul>
          ) : projects.length === 0 ? (
            <p className="py-16 text-center text-brand-muted border-y border-[rgba(11,31,69,0.12)]">
              New projects are on their way. Check back soon.
            </p>
          ) : (
            <ol className="border-t border-[rgba(11,31,69,0.12)]">
              {projects.map((project: any, idx: number) => {
                const d = parseEventDate(project);
                return (
                  <li key={project.id ?? idx} data-reveal className="border-b border-[rgba(11,31,69,0.12)]">
                    <Link
                      href={`/projects/${project.slug}`}
                      onPointerEnter={() => setActive(idx)}
                      onFocus={() => setActive(idx)}
                      onBlur={() => setActive(null)}
                      className="group grid grid-cols-[4.5rem_1fr_auto] md:grid-cols-[9rem_1fr_14rem_auto] items-center gap-4 md:gap-8 py-5 md:py-7 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hover:pl-4"
                    >
                      {/* Phone: real thumbnail; desktop: the month */}
                      <span className="md:hidden relative w-[4.5rem] h-[4.5rem] rounded-[0.75rem] overflow-hidden bg-brand-blue">
                        <Image src={fixImageUrl(project.image_url)} alt="" fill sizes="72px" className="object-cover" />
                      </span>
                      <span className="hidden md:block label text-brand-muted tabular-nums">
                        {d ? MONTH_FMT.format(d) : project.year}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display font-semibold text-brand-ink text-[1.25rem] md:text-[2rem] leading-[1.1] tracking-[-0.03em] line-clamp-2">
                          {(project.title || "").trim()}
                        </span>
                        <span className="md:hidden mt-1 block text-[13px] text-brand-muted">
                          {d ? MONTH_FMT.format(d) : project.year} &middot; {project.category}
                        </span>
                      </span>
                      <span className="hidden md:block text-[15px] text-brand-muted">{project.category}</span>
                      <Hand className="text-brand-ink" />
                    </Link>
                  </li>
                );
              })}
            </ol>
          )}

          {/* Floating preview */}
          <div
            ref={previewRef}
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute left-0 top-0 z-20 w-[19rem] aspect-[4/5] rounded-[1.25rem] overflow-hidden bg-brand-blue invisible opacity-0 shadow-[0_30px_60px_-20px_rgba(11,31,69,0.45)]"
          >
            {projects.map((p, idx) => (
              <Image
                key={p.id ?? idx}
                src={fixImageUrl(p.image_url)}
                alt=""
                fill
                sizes="304px"
                className={`object-cover transition-opacity duration-500 ${active === idx ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

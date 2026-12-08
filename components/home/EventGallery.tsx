"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { fixImageUrl } from "@/components/shared/Swarna";

interface GallerySlide {
  id: number | string;
  title: string;
  caption: string;
  image_url: string;
  order_index: number;
}

// Fallback slides shown while loading or if the API has no data yet
const FALLBACK_SLIDES: Omit<GallerySlide, "id" | "order_index">[] = [
  {
    image_url: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1498&auto=format&fit=crop",
    title: "Leadership Summits",
    caption: "Empowering the next generation through collaborative learning.",
  },
  {
    image_url: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop",
    title: "Global Service",
    caption: "Extending our reach far beyond local borders to impact lives.",
  },
  {
    image_url: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=2070&auto=format&fit=crop",
    title: "Youth Empowerment",
    caption: "Cultivating talent and drive in every community we touch.",
  },
];

export default function EventGallery() {
  const [slides, setSlides] = useState<GallerySlide[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data: any[]) => {
        if (Array.isArray(data) && data.length > 0) {
          const allSlides: GallerySlide[] = [];
          data.forEach(item => {
            // Only include actual content items, not settings, and skip trash
            if (!["project", "blog", "event", "award"].includes(item.type) || item.status === "trash" || (item.category || "").toUpperCase() === "SYSTEM") return;

            const time = new Date(item.created_at || 0).getTime();

            if (item.image_url) {
              allSlides.push({
                id: `${item.id}-main`,
                title: item.title,
                caption: item.description || item.category,
                image_url: fixImageUrl(item.image_url),
                order_index: time
              });
            }

            try {
              const galleries = JSON.parse(item.gallery_urls || "[]");
              if (Array.isArray(galleries)) {
                galleries.forEach((gUrl: string, gIdx: number) => {
                  allSlides.push({
                    id: `${item.id}-gallery-${gIdx}`,
                    title: item.title,
                    caption: item.description || item.category,
                    image_url: fixImageUrl(gUrl),
                    order_index: time - (gIdx + 1) // slightly offset to keep ordering deterministic
                  });
                });
              }
            } catch (e) {
              // ignore JSON parse errors
            }
          });

          allSlides.sort((a, b) => b.order_index - a.order_index);

          if (allSlides.length > 0) {
            setSlides(allSlides.slice(0, 15));
          } else {
            setSlides(FALLBACK_SLIDES as GallerySlide[]);
          }
        } else {
          setSlides(FALLBACK_SLIDES as GallerySlide[]);
        }
      })
      .catch(() => setSlides(FALLBACK_SLIDES as GallerySlide[]));
  }, []);

  const paginate = (newDirection: number) => {
    if (slides.length === 0) return;
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + slides.length) % slides.length);
  };

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length === 0 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, slides.length, paused]);

  const current = slides[currentIndex];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section aria-labelledby="gallery-title" className="py-24 md:py-36 bg-brand-ink text-white relative overflow-hidden">
      <div className="container-custom max-w-[1440px] relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="label text-brand-gold mb-5">From the club archive</p>
            <h2 id="gallery-title" className="display-l !text-white">
              Moments of <span className="italic font-normal text-brand-gold">fellowship.</span>
            </h2>
          </div>
          {slides.length > 0 && (
            <p className="label text-white/70 tabular-nums" aria-live="polite">
              <span className="text-white">{pad(currentIndex + 1)}</span> / {pad(slides.length)}
            </p>
          )}
        </div>

        {slides.length === 0 ? (
          <div className="relative aspect-[4/5] sm:aspect-[16/9] w-full rounded-[1.25rem] bg-white/5 animate-pulse" />
        ) : (
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="relative aspect-[4/5] sm:aspect-[16/9] w-full rounded-[1.25rem] overflow-hidden bg-brand-blue">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  initial={{ clipPath: direction >= 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
                  animate={{ clipPath: "inset(0 0 0 0%)" }}
                  exit={{ opacity: 1, transition: { duration: 1.1 } }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <motion.div
                    initial={{ scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    {/* Many club images are posters: show the whole frame over a blurred copy of itself */}
                    <Image
                      src={current.image_url}
                      alt=""
                      fill
                      sizes="400px"
                      quality={40}
                      className="object-cover blur-2xl scale-110 opacity-60"
                    />
                    <Image
                      src={current.image_url}
                      alt={current.title}
                      fill
                      sizes="(max-width: 1440px) 100vw, 1344px"
                      className="object-contain md:object-contain"
                    />
                  </motion.div>
                  
                </motion.div>
              </AnimatePresence>

            </div>


              <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[8.5rem] md:min-h-[11rem]">
                <motion.div
                  key={`cap-${currentIndex}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-9"
                >
                  <h3 className="font-display font-bold text-white text-[1.75rem] md:text-[3rem] leading-[1.02] tracking-[-0.035em] mb-3 md:mb-4">
                    {current.title}
                  </h3>
                  {current.caption && (
                    <p className="text-[15px] md:text-[17px] text-white/80 leading-relaxed line-clamp-2 md:line-clamp-3 max-w-2xl">
                      {current.caption}
                    </p>
                  )}
                </motion.div>
              </div>
            {/* Controls */}
            <div className="mt-6 md:mt-8 flex items-center gap-5">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous photo"
                className="group w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-ink hover:border-brand-gold transition-colors duration-300"
              >
                <ChevronLeftIcon className="w-5 h-5 transition-transform duration-500 group-hover:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next photo"
                className="group w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-ink hover:border-brand-gold transition-colors duration-300"
              >
                <ChevronRightIcon className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-0.5" />
              </button>
              <div className="flex-1 hidden sm:flex items-center gap-1.5 ml-4" role="group" aria-label="Choose a photo">
                {slides.map((s, idx) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => {
                      setDirection(idx > currentIndex ? 1 : -1);
                      setCurrentIndex(idx);
                    }}
                    aria-label={`Photo ${idx + 1}: ${s.title}`}
                    aria-current={idx === currentIndex ? "true" : undefined}
                    className="group flex-1 py-3"
                  >
                    <span
                      className={`block h-[2px] rounded-full transition-colors duration-500 ${idx === currentIndex ? "bg-brand-gold" : "bg-white/25 group-hover:bg-white/60"}`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

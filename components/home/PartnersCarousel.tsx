"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { fixImageUrl } from "@/components/shared/Swarna";

/** Uploaded logo file names are often not names ("download (1)"); fall back to a generic label. */
function partnerAlt(name?: string) {
  const n = (name || "").trim();
  if (!n || /^(download|unnamed|images?|inner|bg removed|brand-logo)\b|^\d+$|copy$/i.test(n)) return "Club partner logo";
  return `${n} logo`;
}

export default function PartnersCarousel() {
  const [partners, setPartners] = useState<any[]>([]);

  useEffect(() => {
    fetch(`/api/partners?t=${new Date().getTime()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setPartners(data);
      })
      .catch((err) => console.error("Could not fetch partners:", err));
  }, []);

  if (partners.length === 0) return null;

  return (
    <section aria-labelledby="partners-title" className="py-20 md:py-28 bg-white overflow-hidden border-t border-[rgba(11,31,69,0.08)]">
      <div className="container-custom max-w-[1440px] mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 id="partners-title" className="font-display font-bold text-[2rem] md:text-[2.75rem] leading-none tracking-[-0.04em] text-brand-ink">
          Partners who serve with us
        </h2>
        <p className="text-[15px] text-brand-muted max-w-sm">
          Organisations and clubs we have worked alongside on projects and events.
        </p>
      </div>

      <div className="relative flex overflow-hidden group py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
            className="flex shrink-0 items-center animate-[marqueeFull_45s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          >
            {partners.map((partner, idx) => (
              <li key={`${partner.id}-${idx}`} className="flex items-center justify-center w-[180px] md:w-[240px] px-6 md:px-10">
                <Image
                  src={fixImageUrl(partner.image_url)}
                  alt={copy === 1 ? "" : partnerAlt(partner.name)}
                  width={180}
                  height={80}
                  loading="lazy"
                  className="max-h-14 md:max-h-16 w-auto object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-[filter,opacity] duration-500"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

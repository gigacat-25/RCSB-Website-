"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Roll, Hand, fixImageUrl, rotaryYear } from "@/components/shared/Swarna";

export default function LeadershipPreview() {
  const [team, setTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/team")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data)) {
          setTeam(data.slice(0, 4)); // Only show top 4 on home
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch team preview:", err);
        setLoading(false);
      });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const memberVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as any },
    },
  };

  const year = rotaryYear();

  return (
    <section aria-labelledby="leaders-title" className="py-24 md:py-36 bg-white relative overflow-hidden">
      <div className="container-custom max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="lg:col-span-8">
            <p className="label text-brand-muted mb-5">Board of directors {year.label}</p>
            <h2 id="leaders-title" className="display-l !text-brand-ink">Meet our leadership</h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link href="/team" className="group inline-flex items-center gap-4 font-display font-semibold text-[16px] text-brand-ink">
              <Roll>Meet the full board</Roll>
              <Hand />
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="space-y-4 animate-pulse">
                <div className="aspect-[4/5] rounded-[1.25rem] bg-[rgba(11,31,69,0.06)]" />
                <div className="h-5 w-32 bg-[rgba(11,31,69,0.06)] rounded" />
              </div>
            ))}
          </div>
        ) : team.length === 0 ? (
          <p className="py-16 text-center text-brand-muted">The new board will be announced here soon.</p>
        ) : (
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-8"
          >
            {team.map((member: any, idx: number) => (
              <motion.li
                key={member.id ?? idx}
                variants={memberVariants}
                className={`group ${idx % 2 === 1 ? "lg:mt-16" : ""}`}
              >
                <div className="relative aspect-[4/5] rounded-[1.25rem] overflow-hidden mb-5 bg-brand-ground">
                  <Image
                    src={member.image_url ? fixImageUrl(member.image_url) : "/favicon.png"}
                    alt={member.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className={`transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${member.image_url ? "object-cover scale-[1.05] group-hover:scale-100" : "object-contain p-12"}`}
                  />
                  {member.bio && (
                    <div className="absolute inset-x-3 bottom-3 bg-white/95 p-4 rounded-[0.9rem] opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hidden md:block">
                      <p className="text-brand-ink text-[14px] leading-snug line-clamp-4">&ldquo;{member.bio}&rdquo;</p>
                    </div>
                  )}
                </div>
                <h3 className="font-display font-semibold text-[1.2rem] md:text-[1.5rem] leading-[1.1] tracking-[-0.03em] text-brand-ink">{member.name}</h3>
                <p className="mt-1.5 text-[14px] text-brand-muted">{member.role}</p>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </section>
  );
}

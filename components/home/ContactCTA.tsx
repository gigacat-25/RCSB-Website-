"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Roll } from "@/components/shared/Swarna";

export default function ContactCTA() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as any } },
  };

  return (
    <section aria-labelledby="cta-title" className="bg-brand-gold text-brand-ink relative overflow-hidden">
      {/* A slice of the dial: the year keeps turning */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-[18rem] -top-[10rem] w-[44rem] h-[44rem] md:-right-[10rem] text-brand-ink/15 animate-[spin_240s_linear_infinite] motion-reduce:animate-none"
      >
        <circle cx="300" cy="300" r="284" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="300" cy="300" r="262" fill="none" stroke="currentColor" strokeWidth="1" />
        {Array.from({ length: 120 }, (_, i) => {
          const a = (i * 3 * Math.PI) / 180;
          const major = i % 10 === 0;
          const r1 = 284;
          const r2 = major ? 256 : 270;
          return (
            <line
              key={i}
              x1={300 + r1 * Math.sin(a)}
              y1={300 - r1 * Math.cos(a)}
              x2={300 + r2 * Math.sin(a)}
              y2={300 - r2 * Math.cos(a)}
              stroke="currentColor"
              strokeWidth={major ? 2 : 1}
            />
          );
        })}
      </svg>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={containerVariants}
        className="container-custom max-w-[1440px] relative py-24 md:py-36"
      >
        <motion.p variants={itemVariants} className="label text-brand-ink/80 mb-6">
          Open to students and young professionals aged 18 to 30
        </motion.p>
        <motion.h2 id="cta-title" variants={itemVariants} className="display-xl !text-brand-ink max-w-5xl">
          Ready to make a <span className="italic font-normal">real difference?</span>
        </motion.h2>
        <motion.p variants={itemVariants} className="mt-8 text-[18px] md:text-[20px] leading-[1.55] max-w-xl text-brand-ink/85">
          Join the Rotaract Club of Swarna Bengaluru. Work towards a brighter future and connect the world.
        </motion.p>
        <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Link href="/contact" className="btn btn-ink">
            <Roll>Become a Member</Roll>
          </Link>
          <Link
            href="/contact"
            className="btn border border-brand-ink/40 text-brand-ink hover:text-white before:bg-brand-ink"
          >
            <Roll>Send us a Message</Roll>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

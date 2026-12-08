"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { UserGroupIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { motion, useInView, animate } from "framer-motion";
import { Roll, Hand } from "@/components/shared/Swarna";

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    const node = ref.current;
    if (!node) return;

    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
      onUpdate(val) {
        node.textContent = Math.round(val).toString();
      },
    });

    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>0</span>;
}

export default function About() {
  const [memberCount, setMemberCount] = useState(50);
  const [aboutImage, setAboutImage] = useState("/group-photo-2.jpeg");

  useEffect(() => {
    fetch('/api/team')
      .then(res => res.json())
      .then(data => {
        if (data && Array.isArray(data) && data.length > 0) {
          setMemberCount(data.length);
        }
      })
      .catch(err => console.error("Could not fetch team count:", err));

    fetch("/api/settings/about-photo")
      .then(res => res.json())
      .then(data => {
        if (data && data.url) setAboutImage(data.url);
      })
      .catch(err => console.error("Could not load about photo:", err));
  }, []);

  const imageContainerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as any }
    }
  };

  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const textItemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as any }
    }
  };

  return (
    <section aria-labelledby="about-title" className="py-24 md:py-36 bg-brand-ground relative overflow-hidden">
      <div className="container-custom max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-x-8 items-end">

          {/* Visual side */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={imageContainerVariants}
            className="relative lg:col-span-7"
          >
            <div className="relative rounded-[1.25rem] overflow-hidden group aspect-[4/3] md:aspect-[16/10] bg-brand-blue">
              <Image
                src={aboutImage}
                alt="Members of the Rotaract Club of Swarna Bengaluru together at a club event"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover scale-[1.04] group-hover:scale-100 transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </div>

            {/* Member count chip */}
            <div className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 bg-brand-ink text-white rounded-[1rem] px-5 py-4 flex items-center gap-4 max-w-[19rem]">
              <span className="font-display font-bold text-[2.5rem] leading-none tracking-[-0.04em] text-brand-gold tabular-nums">
                <Counter value={memberCount} />
              </span>
              <span className="text-[13px] leading-snug text-white/80">
                people on this year&rsquo;s club roster
              </span>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={textContainerVariants}
            className="lg:col-span-5 lg:pl-6"
          >
            <motion.p variants={textItemVariants} className="label text-brand-muted mb-5">Who we are</motion.p>
            <motion.h2 id="about-title" variants={textItemVariants} className="display-l !text-brand-ink mb-8">
              Together, change <span className="italic font-normal text-brand-blue">is possible.</span>
            </motion.h2>

            <motion.div variants={textItemVariants} className="space-y-5 text-brand-muted text-[17px] leading-[1.6]">
              <p>
                Rotaract Club of Swarna Bengaluru (formerly Rotaract Club of Bangalore Seshadripuram)
                emerged in the cradle of service dreamt by 15 young friends in Bengaluru in 2014.
              </p>
              <p>
                Since then the team has grown, and so has the work. As part of Rotary International,
                RCSB connects young people with the city through service, fellowship and professional
                growth. Join us to inspire and serve.
              </p>
            </motion.div>

            <motion.dl variants={textItemVariants} className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-[rgba(11,31,69,0.12)]">
              <div>
                <dt className="flex items-center gap-2 font-display font-semibold text-[19px] text-brand-ink">
                  <UserGroupIcon className="w-5 h-5 text-brand-blue" aria-hidden="true" />
                  Leadership
                </dt>
                <dd className="mt-2 text-[15px] leading-snug text-brand-muted">Mentoring the next generation of changemakers.</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-display font-semibold text-[19px] text-brand-ink">
                  <SparklesIcon className="w-5 h-5 text-brand-blue" aria-hidden="true" />
                  Impact
                </dt>
                <dd className="mt-2 text-[15px] leading-snug text-brand-muted">Service projects that matter to Bengaluru.</dd>
              </div>
            </motion.dl>

            <motion.div variants={textItemVariants} className="mt-10">
              <Link href="/about" className="group inline-flex items-center gap-4 font-display font-semibold text-[16px] text-brand-ink">
                <Roll>Discover our journey</Roll>
                <Hand className="text-brand-ink" />
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

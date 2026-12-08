"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { CalendarIcon } from "@heroicons/react/24/outline";
import { Roll, Hand, fixImageUrl } from "@/components/shared/Swarna";
import { motion } from "framer-motion";

export default function FeaturedContent() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/projects?t=${new Date().getTime()}`);
        const data = await res.json();

        const filteredData = (data || []).filter((p: any) => (p.category || "").toUpperCase() !== "SYSTEM" && p.status !== "trash");
        setBlogs(filteredData.filter((p: any) => p.type === "blog").slice(0, 3));
        setEvents(filteredData.filter((p: any) => p.type === "event" && p.status === "upcoming").slice(0, 2));
      } catch (err) {
        console.error("Failed to fetch featured content:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return null;
  if (blogs.length === 0 && events.length === 0) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as any }
    }
  };

  return (
    <section aria-label="Events and stories" className="pb-24 md:pb-36 bg-brand-ground relative overflow-hidden">
      <div className="container-custom max-w-[1440px] relative z-10">

        {/* Events */}
        {events.length > 0 && (
          <div className="mb-24 md:mb-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-6">
              <div>
                <p className="label text-brand-muted mb-5">Mark your calendars</p>
                <h2 className="display-l !text-brand-ink">Upcoming events</h2>
              </div>
              <Link href="/projects" className="group inline-flex items-center gap-4 font-display font-semibold text-[16px] text-brand-ink">
                <Roll>View all events</Roll>
                <Hand />
              </Link>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
            >
              {events.map((event) => (
                <motion.div key={event.id} variants={itemVariants}>
                  <Link href={`/projects/${event.slug}`} className="group grid grid-cols-1 md:grid-cols-[2fr_3fr] bg-white rounded-[1.25rem] overflow-hidden border border-[rgba(11,31,69,0.08)] h-full">
                    <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[16rem] overflow-hidden bg-brand-blue">
                      <Image
                        src={fixImageUrl(event.image_url)}
                        alt={event.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover scale-[1.06] group-hover:scale-100 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                    </div>
                    <div className="p-6 md:p-8 flex flex-col">
                      <p className="flex items-center gap-2 label text-brand-blue mb-4">
                        <CalendarIcon className="w-4 h-4" aria-hidden="true" />
                        {event.year}
                      </p>
                      <h3 className="font-display font-semibold text-[1.5rem] leading-[1.1] tracking-[-0.03em] text-brand-ink mb-3 line-clamp-2">
                        {event.title}
                      </h3>
                      <p className="text-brand-muted text-[15px] leading-relaxed line-clamp-3">{event.description}</p>
                      <span className="mt-auto pt-6 flex items-center justify-between font-display font-semibold text-[15px] text-brand-ink">
                        See invitation
                        <Hand />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}

        {/* Blogs */}
        {blogs.length > 0 && (
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-6">
              <div>
                <p className="label text-brand-muted mb-5">Latest stories</p>
                <h2 className="display-l !text-brand-ink">From our blog</h2>
              </div>
              <Link href="/blogs" className="group inline-flex items-center gap-4 font-display font-semibold text-[16px] text-brand-ink">
                <Roll>Read all stories</Roll>
                <Hand />
              </Link>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8"
            >
              {blogs.map((blog) => (
                <motion.article key={blog.id} variants={itemVariants}>
                  <Link href={`/blogs/${blog.slug}`} className="group flex flex-col h-full">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] mb-6 bg-brand-blue">
                      <Image
                        src={fixImageUrl(blog.image_url)}
                        alt={blog.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover scale-[1.06] group-hover:scale-100 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                    </div>
                    <p className="label text-brand-muted mb-3">{blog.category}</p>
                    <h3 className="font-display font-semibold text-[1.5rem] leading-[1.12] tracking-[-0.03em] text-brand-ink mb-3 line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-brand-muted text-[15px] leading-relaxed line-clamp-3 mb-6">{blog.description}</p>
                    <span className="mt-auto flex items-center justify-between pt-5 border-t border-[rgba(11,31,69,0.12)] font-display font-semibold text-[15px] text-brand-ink">
                      Read full story
                      <Hand />
                    </span>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
}

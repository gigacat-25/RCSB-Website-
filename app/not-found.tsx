import Link from "next/link";
import { Hand } from "@/components/shared/Swarna";
import {
  HomeIcon,
  FolderIcon,
  TrophyIcon,
  BookOpenIcon,
  UserGroupIcon,
  EnvelopeIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

export default function NotFound() {
  const quickLinks = [
    {
      title: "About RCSB",
      description: "Discover our mission, vision, and 7 focus areas.",
      href: "/about",
      icon: SparklesIcon,
      badge: "Explore",
      color: "from-blue-500/10 to-brand-azure/10 text-brand-azure",
    },
    {
      title: "Our Projects",
      description: "Explore community service & youth leadership initiatives.",
      href: "/projects",
      icon: FolderIcon,
      badge: "Impact",
      color: "from-amber-500/10 to-brand-gold/10 text-amber-500",
    },
    {
      title: "Awards & Honors",
      description: "See our club recognitions, accolades, and milestones.",
      href: "/awards",
      icon: TrophyIcon,
      badge: "Recognitions",
      color: "from-yellow-500/10 to-amber-500/10 text-yellow-500",
    },
    {
      title: "Blogs & Stories",
      description: "Read latest articles, project reports, and news updates.",
      href: "/blogs",
      icon: BookOpenIcon,
      badge: "Read",
      color: "from-emerald-500/10 to-teal-500/10 text-emerald-500",
    },
    {
      title: "Leadership Team",
      description: "Meet the board members and youth leaders of RCSB.",
      href: "/team",
      icon: UserGroupIcon,
      badge: "Board",
      color: "from-indigo-500/10 to-blue-500/10 text-indigo-400",
    },
    {
      title: "Contact & Support",
      description: "Get in touch with us, send inquiries, or join RCSB.",
      href: "/contact",
      icon: EnvelopeIcon,
      badge: "Reach Out",
      color: "from-rose-500/10 to-pink-500/10 text-rose-400",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-brand-ink text-white pt-36 pb-24 md:pt-44 md:pb-32">
      {/* An empty dial: no month is marked for this address */}
      <svg aria-hidden="true" viewBox="0 0 600 600" className="pointer-events-none absolute -right-40 top-16 w-[40rem] h-[40rem] md:right-[-6rem] opacity-60">
        <circle cx="300" cy="300" r="284" fill="none" stroke="rgba(247,168,27,0.35)" />
        <circle cx="300" cy="300" r="262" fill="none" stroke="#F7A81B" strokeWidth="1.5" />
        {Array.from({ length: 120 }, (_, i) => {
          const a = (i * 3 * Math.PI) / 180;
          const major = i % 10 === 0;
          return (
            <line key={i} x1={300 + 284 * Math.sin(a)} y1={300 - 284 * Math.cos(a)} x2={300 + (major ? 268 : 276) * Math.sin(a)} y2={300 - (major ? 268 : 276) * Math.cos(a)} stroke={major ? "#F7A81B" : "rgba(247,168,27,0.45)"} strokeWidth={major ? 2 : 1} />
          );
        })}
        <path d="M 300 4 l -9 -16 h 18 z" fill="#F7A81B" />
      </svg>

      <div className="container-custom max-w-[1440px] relative">
        <p className="label text-brand-gold mb-6">Error 404</p>
        <h1 className="display-xl !text-white max-w-4xl">
          This page isn&rsquo;t on <span className="italic font-normal text-brand-gold">the dial.</span>
        </h1>
        <p className="mt-8 max-w-xl text-[18px] leading-[1.55] text-white/80">
          The page you are looking for might have been moved or renamed. Every project, award and story
          the club has published is still here; pick a way back in.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Link href="/" className="btn btn-gold">
            <HomeIcon className="w-5 h-5" aria-hidden="true" />
            <span>Back to homepage</span>
          </Link>
          <Link href="/contact" className="btn btn-line-light">
            <EnvelopeIcon className="w-5 h-5" aria-hidden="true" />
            <span>Contact support</span>
          </Link>
        </div>

        <h2 className="mt-20 md:mt-28 mb-6 label !text-white/70 font-sans">Popular destinations</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/15 border border-white/15 rounded-[1.25rem] overflow-hidden">
          {quickLinks.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.href} className="bg-brand-ink">
                <Link href={item.href} className="group flex items-start gap-4 p-6 md:p-8 h-full hover:bg-[#10275a] transition-colors">
                  <IconComponent className="w-6 h-6 text-brand-gold shrink-0 mt-1" aria-hidden="true" />
                  <span className="flex-1">
                    <span className="block font-display font-semibold text-[1.35rem] tracking-[-0.03em] text-white">{item.title}</span>
                    <span className="block mt-1.5 text-[15px] text-white/70 leading-snug">{item.description}</span>
                  </span>
                  <Hand className="text-white" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

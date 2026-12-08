"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import NewsletterBar from "@/components/newsletter/NewsletterBar";
import { Roll } from "@/components/shared/Swarna";

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname?.startsWith("/admin")) return null;

  const discover = [
    { href: "/about", label: "Who We Are" },
    { href: "/projects", label: "Impact Portfolio" },
    { href: "/awards", label: "Awards & Milestones" },
    { href: "/blogs", label: "Blogs" },
    { href: "/team", label: "Leadership" },
    { href: "/past-presidents", label: "Past Presidents" },
  ];
  const action = [
    { href: "/contact", label: "Join the Tribe" },
    { href: "/contact", label: "Direct Support" },
    { href: "/contact", label: "Collaborate" },
  ];
  const socials = [
    { href: "https://www.facebook.com/rotaractswarnabengaluru/", label: "Facebook", Icon: FaFacebookF },
    { href: "https://www.instagram.com/rotaract_swarnabengaluru", label: "Instagram", Icon: FaInstagram },
    { href: "https://www.linkedin.com/company/rotaract-club-of-swarna-bengaluru/", label: "LinkedIn", Icon: FaLinkedinIn },
    { href: "https://www.youtube.com/channel/UCE4XQBKSjPs8rj5xyH6FOxA", label: "YouTube", Icon: FaYoutube },
    { href: "https://x.com/RCSwarnaB", label: "X (Twitter)", Icon: FaXTwitter },
  ];

  const linkCls = "group inline-flex text-[15px] text-white/75 hover:text-white transition-colors";

  return (
    <footer className="bg-brand-ink text-white pt-4 pb-10 relative overflow-hidden">
      <NewsletterBar />

      <div className="container-custom max-w-[1440px] relative">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12 mb-16 md:mb-24">
          <div className="col-span-2 lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block" aria-label="Rotaract Club of Swarna Bengaluru, home">
              <Image
                src="/logo.png"
                alt=""
                width={180}
                height={72}
                loading="lazy"
                className="h-16 md:h-20 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-white/75 text-[15px] leading-relaxed max-w-xs">
              Service, fellowship and leadership in Bengaluru since 2014.
            </p>
          </div>

          <nav aria-labelledby="f-discover" className="lg:col-span-2 lg:col-start-6">
            <h2 id="f-discover" className="label !text-brand-gold mb-6 font-sans">Discover</h2>
            <ul className="flex flex-col gap-3">
              {discover.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkCls}><Roll>{l.label}</Roll></Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="f-action" className="lg:col-span-2">
            <h2 id="f-action" className="label !text-brand-gold mb-6 font-sans">Get involved</h2>
            <ul className="flex flex-col gap-3">
              {action.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkCls}><Roll>{l.label}</Roll></Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-3">
            <h2 className="label !text-brand-gold mb-6 font-sans">Reach out</h2>
            <address className="not-italic space-y-5 text-[15px]">
              <p className="text-white/75 leading-relaxed">
                <span className="block text-white font-semibold">Headquarters</span>
                Rotary House of Friendship, 11 Lavelle Road, Bengaluru
              </p>
              <p>
                <span className="block text-white font-semibold">Inquiries</span>
                <a href="mailto:rota.rcbs@gmail.com" className="text-brand-gold underline underline-offset-4 decoration-brand-gold/40 hover:decoration-brand-gold transition-colors">
                  rota.rcbs@gmail.com
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Wordmark: the club's name, with ಸ್ವರ್ಣ (gold) beneath it */}
        <div aria-hidden="true" className="relative select-none border-t border-white/10 pt-10 md:pt-14">
          <p className="font-display font-bold text-[17vw] sm:text-[12vw] lg:text-[9.6vw] leading-[0.86] tracking-[-0.06em] text-white sm:whitespace-nowrap">
            Swarna <br className="sm:hidden" /><span className="text-brand-gold">Bengaluru</span>
          </p>
          <span className="absolute right-0 -top-5 sm:-top-8 translate-y-[-100%] font-kannada font-bold text-[14vw] sm:text-[6vw] leading-none text-transparent [-webkit-text-stroke:1px_rgba(247,168,27,0.5)]">
            ಸ್ವರ್ಣ
          </span>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-white/65">
            <span>&copy; {currentYear} Rotaract Club of Swarna Bengaluru</span>
            <span>Service Above Self</span>
            <Link href="/privacy" className="hover:text-white transition-colors underline-offset-4 hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors underline-offset-4 hover:underline">Terms</Link>
          </div>

          <ul className="flex items-center gap-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-brand-gold hover:border-brand-gold hover:text-brand-ink transition-colors duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 text-[13px] text-white/65">
            <Image
              src="/thescene-logo.png"
              alt=""
              width={40}
              height={40}
              loading="lazy"
              className="w-10 h-10 rounded-md object-contain bg-white/5"
            />
            <span>
              Developed by{" "}
              <a href="https://thescene.co.in" target="_blank" rel="noopener noreferrer" className="text-brand-gold underline underline-offset-4 decoration-brand-gold/40 hover:decoration-brand-gold">
                The Scene Co.
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

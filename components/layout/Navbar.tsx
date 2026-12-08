"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useUser, useClerk } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import { Roll } from "@/components/shared/Swarna";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/awards", label: "Awards" },
  { href: "/blogs", label: "Blogs" },
  { href: "/team", label: "Leadership" },
  { href: "/contact", label: "Contact Us" },
];

function UserAvatar({ user, size = "w-9 h-9" }: { user: any; size?: string }) {
  const [imgError, setImgError] = useState(false);
  const initials = user?.firstName
    ? `${user.firstName[0]}${user.lastName ? user.lastName[0] : ""}`.toUpperCase()
    : user?.username?.[0]?.toUpperCase() || user?.fullName?.[0]?.toUpperCase() || "U";

  if (!user?.imageUrl || imgError) {
    return (
      <div className={`${size} rounded-full bg-brand-gold text-brand-blue flex items-center justify-center font-bold text-xs shrink-0 select-none shadow-sm`}>
        {initials}
      </div>
    );
  }

  return (
    <div className={`${size} rounded-full overflow-hidden shrink-0 relative bg-brand-gold/20`}>
      <Image
        src={user.imageUrl}
        alt={user.fullName || "User profile"}
        fill
        sizes="36px"
        className="object-cover"
        unoptimized
        onError={() => setImgError(true)}
      />
    </div>
  );
}

function AuthSection({ scrolled = false }: { scrolled?: boolean }) {
  const { isSignedIn, isLoaded, user } = useUser();
  const { openSignIn, openSignUp, signOut, openUserProfile } = useClerk();

  if (!isLoaded) {
    return <div className="w-4 h-4 border-2 border-brand-gold/30 border-t-brand-gold rounded-full animate-spin" />;
  }

  if (isSignedIn) {
    return (
      <div className="flex items-center gap-4">
        <Link
          href="/admin"
          className={`text-[11px] font-black uppercase tracking-[0.25em] whitespace-nowrap transition-colors ${scrolled ? "text-brand-blue hover:text-brand-azure" : "text-brand-gold hover:text-yellow-300"
            }`}
        >
          My Dashboard
        </Link>

        <button
          onClick={() => openUserProfile()}
          className="rounded-full border-2 border-brand-gold/40 hover:border-brand-gold hover:scale-105 transition-all shrink-0 focus:outline-none focus:ring-2 focus:ring-brand-gold"
          title="Account Profile"
          aria-label="Open User Profile"
        >
          <UserAvatar user={user} size="w-9 h-9" />
        </button>

        <button
          onClick={() => signOut()}
          className={`text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${scrolled ? "text-brand-gray hover:text-brand-blue" : "text-white/60 hover:text-white"
            }`}
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-5">
      <button
        onClick={() => openSignIn()}
        className={`text-[14px] font-semibold whitespace-nowrap transition-colors ${scrolled ? "text-brand-ink" : "text-white"
          }`}
      >
        <Roll>Log In</Roll>
      </button>

      <button
        onClick={() => openSignUp()}
        className="btn btn-gold !min-h-[2.75rem] !px-6 !text-[14px] whitespace-nowrap"
      >
        <Roll>Join Us</Roll>
      </button>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Read scroll through ScrollTrigger (driven by Lenis on the GSAP ticker), not a raw listener.
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setScrolled(self.scroll() > 12),
      onRefresh: (self) => setScrolled(self.scroll() > 12),
    });
    setScrolled(window.scrollY > 12);
    return () => st.kill();
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Background Layer — Handles Glassmorphism & Scrolled State */}
      <div
        className={`absolute inset-0 transition-all duration-500 -z-10 ${scrolled || open
            ? "bg-[#F7F8FB]/92 backdrop-blur-md border-b border-[rgba(11,31,69,0.08)]"
            : "bg-transparent"
          }`}
        style={{
          height: scrolled ? '72px' : '88px'
        }}
      />

      <div className={`max-w-screen-xl mx-auto px-6 md:px-8 flex items-center justify-between transition-all duration-500 ${scrolled ? "h-[72px]" : "h-[88px]"
        }`}>
        {/* Logo */}
        <Link
          href="/"
          aria-label="Rotaract Club of Swarna Bengaluru, home"
          className="shrink-0 relative z-50 flex items-center rounded-full"
        >
          <Image
            src="/logo.png"
            alt=""
            width={160}
            height={64}
            priority
            className={`transition-all duration-500 w-auto object-contain ${scrolled ? "h-11 md:h-12" : "h-12 md:h-14"}`}
          />
        </Link>

        {/* Desktop Nav Links — Center */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-2 text-[14px] font-semibold whitespace-nowrap transition-colors duration-300 ${isActive
                    ? scrolled ? "text-brand-ink" : "text-white"
                    : scrolled
                      ? "text-brand-muted hover:text-brand-ink"
                      : "text-white/75 hover:text-white"
                  }`}
              >
                <Roll>{link.label}</Roll>
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-1/2 -ml-[3px] h-[6px] w-[6px] bg-brand-gold rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 26 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Auth — Right */}
        <div className="hidden lg:flex items-center gap-5">
          <div className={`h-5 w-px ${scrolled ? "bg-gray-300" : "bg-white/25"}`} />
          <AuthSection scrolled={scrolled} />
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 rounded-lg transition-colors relative z-50 ${open
              ? "text-white" // Menu is dark, so X should be white
              : (scrolled ? "text-brand-blue hover:bg-gray-100" : "text-white hover:bg-white/10")
            }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <div className="w-6 flex flex-col gap-[5px]">
            <span className={`block h-[2px] bg-current rounded-full transition-all duration-300 ${open ? "rotate-45 translate-y-[7px] w-6" : "w-6"}`} />
            <span className={`block h-[2px] bg-current rounded-full transition-all duration-300 ${open ? "opacity-0" : "w-4"}`} />
            <span className={`block h-[2px] bg-current rounded-full transition-all duration-300 ${open ? "-rotate-45 -translate-y-[7px] w-6" : "w-5"}`} />
          </div>
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            id="mobile-menu"
            className="lg:hidden fixed inset-0 bg-brand-ink z-40 overflow-y-auto"
          >
            <nav aria-label="Mobile" className="flex flex-col items-start justify-center min-h-screen pt-28 pb-12 px-8 gap-3">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.04, duration: 0.4, ease: "easeOut" }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center gap-3 font-display text-[2.5rem] leading-[1.05] font-bold tracking-[-0.04em] transition-colors duration-300 ${isActive ? "text-brand-gold" : "text-white hover:text-brand-gold"
                        }`}
                    >
                      {isActive && <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-brand-gold" />}
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + navLinks.length * 0.04, duration: 0.4 }}
                className="w-full max-w-sm mt-6 pt-8 border-t border-white/15 flex flex-col gap-3"
              >
                <MobileAuth />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + navLinks.length * 0.04, duration: 0.5 }}
                className="mt-8 flex flex-col items-start gap-2 opacity-60"
              >
                <Image src="/logo.png" alt="RCSB" width={100} height={40} className="h-10 w-auto grayscale invert brightness-0 object-contain" />
                <p className="text-[12px] font-semibold text-white">Swarna Bengaluru</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileAuth() {
  const { isSignedIn, isLoaded, user } = useUser();
  const { openSignIn, openSignUp, signOut, openUserProfile } = useClerk();

  if (!isLoaded) return null;

  if (isSignedIn) {
    return (
      <>
        <button
          onClick={() => openUserProfile()}
          className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-colors w-full text-left"
        >
          <UserAvatar user={user} size="w-10 h-10" />
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-sm font-bold text-white truncate">
              {user.fullName || user.username || "My Account"}
            </span>
            <span className="text-xs text-brand-gold/80 truncate">
              {user.primaryEmailAddress?.emailAddress}
            </span>
          </div>
        </button>
        <Link href="/admin" className="w-full text-center py-3 rounded-xl text-sm font-bold bg-brand-gold text-brand-blue shadow-md">
          My Dashboard
        </Link>
        <button onClick={() => signOut()} className="w-full text-center py-3 rounded-xl text-sm font-bold text-red-400 border border-red-900/30 hover:bg-red-500/10 transition-colors">
          Sign Out
        </button>
      </>
    );
  }

  return (
    <>
      <button
        onClick={() => openSignIn()}
        className="w-full py-3 text-brand-gold border border-brand-gold/40 rounded-xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-gold/10 transition-all active:scale-[0.98]"
      >
        Sign In
      </button>
      <button
        onClick={() => openSignUp()}
        className="w-full py-3 text-brand-blue bg-brand-gold rounded-xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-yellow-400 transition-all shadow-lg shadow-brand-gold/10 active:scale-[0.98]"
      >
        Join Us
      </button>
    </>
  );
}

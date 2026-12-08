import { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ClerkProvider } from "@clerk/nextjs";
import Providers from "./providers";
import SubscribePopup from "@/components/newsletter/SubscribePopup";
import AutoSubscribeOnLogin from "@/components/newsletter/AutoSubscribeOnLogin";
import CookieConsent from "@/components/layout/CookieConsent";
import SwarnaAIWidget from "@/components/ai/SwarnaAIWidget";
import { Bricolage_Grotesque, Hanken_Grotesk, Playfair_Display, Noto_Sans_Kannada } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-display", display: "swap" });
const text = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-text", display: "swap" });
const accent = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], style: ["italic", "normal"], variable: "--font-accent", display: "swap" });
const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], weight: ["700"], variable: "--font-kannada", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://rotaractswarnabengaluru.in"),
  title: {
    template: "%s | Rotaract Swarna Bengaluru",
    default: "Rotaract Club of Swarna Bengaluru | RI District 3192",
  },
  description:
    "Official website of Rotaract Club of Swarna Bengaluru, RI District 3192. Developing youth leadership through community service, fellowship, and networking in Bengaluru.",
  keywords: [
    "Rotaract Club of Swarna Bengaluru",
    "Rotaract Bengaluru",
    "Rotaract 3192",
    "Swarna Bengaluru",
    "Community Service Bengaluru",
    "Youth Leadership Karnataka",
    "Rotary District 3192",
    "Fellowship"
  ],
  authors: [{ name: "RCSB" }],
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://rotaractswarnabengaluru.in",
    siteName: "Rotaract Club of Swarna Bengaluru",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Rotaract Club of Swarna Bengaluru: the Rotary year dial" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning className={`${display.variable} ${text.variable} ${accent.variable} ${kannada.variable}`}>
        <body className="min-h-screen flex flex-col font-sans bg-brand-light">
          <a href="#main" className="skip-link">Skip to content</a>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "NGO",
                "name": "Rotaract Club of Swarna Bengaluru",
                "url": "https://rotaractswarnabengaluru.in",
                "logo": "https://rotaractswarnabengaluru.in/logo.png",
                "sameAs": [
                  "https://www.facebook.com/rotaractswarnabengaluru/",
                  "https://www.instagram.com/rotaract_swarnabengaluru",
                  "https://www.linkedin.com/company/rotaract-club-of-swarna-bengaluru/",
                  "https://www.youtube.com/channel/UCE4XQBKSjPs8rj5xyH6FOxA",
                  "https://x.com/RCSwarnaB"
                ]
              })
            }}
          />
          <Providers>
            <AutoSubscribeOnLogin />
            <Navbar />
            <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
            <Footer />
            <SubscribePopup />
            <CookieConsent />
            <SwarnaAIWidget />
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}

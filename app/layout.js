import "./globals.css";
import { Inter, Sora, Fraunces } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import PageIntro from "@/components/PageIntro";
import ScrollProgress from "@/components/ScrollProgress";
import JsonLd from "@/components/JsonLd";
import { organizationLd, SITE_URL } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const fraunces = Fraunces({
  weight: ["400", "500"],
  style: ["italic", "normal"],
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TrademarkIndia · Trademark, Patent & IP Registration in India",
    template: "%s · TrademarkIndia",
  },
  description:
    "TrademarkIndia is India's trusted intellectual property firm. Trademark, patent, copyright and design registration, IP litigation and ISO certification. 12+ years and 8,500+ trademarks filed.",
  keywords: [
    "trademark registration India",
    "patent registration",
    "copyright registration",
    "design registration",
    "IP litigation",
    "ISO certification",
    "TrademarkIndia",
  ],
  icons: { icon: "/favicon.ico" },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${fraunces.variable}`}>
      <body>
        <JsonLd data={organizationLd()} />
        <ScrollProgress />
        <PageIntro />
        <Navbar />
        <main className="pb-[52px] lg:pb-0">{children}</main>
        <Footer />
        <ChatWidget />
        <StickyMobileCTA />
      </body>
    </html>
  );
}

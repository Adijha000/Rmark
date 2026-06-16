import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { Instrument_Serif, Fira_Code } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import JsonLd from "@/components/JsonLd";
import { organizationLd, SITE_URL } from "@/lib/seo";

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const fira = Fira_Code({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-fira",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RMark — Trademark, Patent & IP Registration in India",
    template: "%s · RMark",
  },
  description:
    "RMark is India's trusted intellectual property firm — trademark, patent, copyright and design registration, IP litigation and ISO certification. 12+ years, 8,500+ trademarks filed.",
  keywords: [
    "trademark registration India",
    "patent registration",
    "copyright registration",
    "design registration",
    "IP litigation",
    "ISO certification",
    "RMark",
  ],
  icons: { icon: "/favicon.ico" },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${instrument.variable} ${fira.variable}`}>
      <body>
        <JsonLd data={organizationLd()} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { site } from "@/lib/site";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Cursor from "@/components/motion/Cursor";
import MicroFX from "@/components/motion/MicroFX";
import PageTransition from "@/components/motion/PageTransition";

const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

// v2 display face: Inter Tight (Google Fonts, OFL), a calm neo-grotesk for the hero headline
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "PDN · Websites people trust & assistants that answer your customers",
    template: "%s · PDN",
  },
  description:
    "We build websites people trust, and AI assistants that reply, book and follow up day and night. So you stop losing customers while you're working.",
  // TODO [CONFIRM]: final domain (metadataBase above) before launch
  openGraph: {
    siteName: "Pishon Digital Network",
    locale: "en_NG",
    title: "PDN · Pishon Digital Network",
    description:
      "Websites people trust, and assistants that answer your customers day and night.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${satoshi.variable} ${interTight.variable} ${jetbrains.variable}`}>
      <body>
        <SmoothScroll />
        <Cursor />
        <MicroFX />
        {children}
        <PageTransition />
        <GoogleAnalytics />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import {
  Instrument_Serif,
  Playfair_Display,
  Work_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/seo";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

/** Bold prestige face — used for the hero organization lockup name. */
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800"],
  style: ["normal"],
  variable: "--font-playfair",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-work-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Ikeduru Economic Development Forum (IEDF)",
    template: "%s | IEDF",
  },
  description:
    "IEDF is a diaspora-home founded, apolitical economic development forum working toward a self-sustaining Ikeduru, Imo State, Nigeria.",
  applicationName: "IEDF",
  authors: [{ name: "Ikeduru Economic Development Forum", url: getSiteUrl() }],
  creator: "Ikeduru Economic Development Forum",
  category: "nonprofit",
  icons: {
    icon: "/favicon.ico",
    apple: "/images/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Ikeduru Economic Development Forum",
    images: [{ url: "/images/og-iedf.jpg", alt: "Ikeduru Economic Development Forum" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-iedf.jpg"],
  },
};

async function documentLang() {
  try {
    return await getLocale();
  } catch {
    return "en";
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await documentLang();
  return (
    <html lang={lang} suppressHydrationWarning>
      <body
        className={`${instrumentSerif.variable} ${playfairDisplay.variable} ${workSans.variable} ${plexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

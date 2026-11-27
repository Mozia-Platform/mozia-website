import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import { Measure } from "@/features/shared/components/Measure";
import { siteConfig } from "@/lib/config";
import { socialImage } from "@/lib/seo";
import "./globals.css";

// next/font downloads both families at build time and serves them from this site, so
// pages make no request to Google Fonts.
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Mozia — Open-source, self-hosted Backend-as-a-Service",
    template: "%s — Mozia",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.owner }],
  creator: siteConfig.owner,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_GB",
    title: `Mozia — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `Mozia — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [socialImage.url],
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#051a47",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className={`${manrope.variable} ${jetbrainsMono.variable}`}>
        {children}
        <Measure />
      </body>
    </html>
  );
}

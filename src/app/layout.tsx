import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mozia — Your Backend. Your Database. Your Hosting.",
    template: "%s — Mozia",
  },
  description:
    "Mozia is an open-source Backend-as-a-Service. Manage your data, authentication and APIs on infrastructure you control with Mozia Core.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${jetbrainsMono.variable}`}>{children}</body>
    </html>
  );
}

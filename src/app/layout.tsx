import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import FaviconCycler from "./FaviconCycler";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Used by terminal mode (click the logo on the homepage)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["300"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hazar nl",
  description:
    "Brand, product, and web design partnership for startup founders who don’t wait around.",
  icons: {
    icon: { url: "/favicon.gif", type: "image/gif" },
  },
};

// Browser bar color on phones, matching the light or dark background
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Visitors analytics: loads on every page, tag kept exactly as Visitors provides it */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="https://cdn.visitors.now/v.js" data-token="b9e28235-6f1d-476c-abac-293f165bc26f"></script>
      </head>
      <body className={`${inter.className} ${inter.variable} ${geistMono.variable} antialiased`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VG4ENNGKSP"
          strategy="beforeInteractive"
        />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-VG4ENNGKSP');
          `}
        </Script>
        {children}
        <FaviconCycler />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

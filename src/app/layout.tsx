import type { Metadata } from "next";
import { Inter } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Hazar nl",
  description:
    "Brand, product, and web design partnership for startup founders who don’t wait around.",
  icons: {
    icon: { url: "/favicon.gif", type: "image/gif" },
  },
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
        <script src="https://cdn.visitors.now/v.js" data-token="9755ebc1-5c0a-4a3c-ac88-8ca6ba8a3b89"></script>
      </head>
      <body className={`${inter.className} ${inter.variable} antialiased`}>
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

import type { Metadata } from "next";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ContactShell } from "@/components/layout/ContactShell";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { createMetadata, organizationJsonLd } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Contact } from "@/components/sections/Contact";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = createMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = organizationJsonLd();
  const analyticsId = process.env.NEXT_PUBLIC_GTM_ID?.trim();

  const isGtm = analyticsId?.startsWith("GTM-");
  const isGa4 = analyticsId?.startsWith("G-");

  return (
    <html
      lang="en"
      id="top"
      className={`${inter.variable} h-full antialiased`}
    >
      {isGtm && analyticsId ? <GoogleTagManager gtmId={analyticsId} /> : null}
      {isGa4 && analyticsId ? <GoogleAnalytics gaId={analyticsId} /> : null}
      <body className="min-h-full flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ContactShell>
          <SiteHeader />
          {children}
          <Contact />
        </ContactShell>
        <Analytics />
        <RevealOnScroll />
      </body>
    </html>
  );
}

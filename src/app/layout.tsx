import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://propilo.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Propilo — High-Performance AI Engineering Studio",
    template: "%s — Propilo",
  },
  description:
    "Propilo builds AI agents, web & mobile products, and growth systems. Full-stack AI engineering from Chennai to the world. We build. You profit.",
  authors: [{ name: "Propilo", url: SITE_URL }],
  creator: "Propilo",
  publisher: "Propilo",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Propilo",
    title: "Propilo — High-Performance AI Engineering Studio",
    description:
      "Full-stack AI, Web & Mobile — engineered from Chennai to the world. We build. You profit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Propilo — High-Performance AI Engineering Studio",
    description:
      "Full-stack AI, Web & Mobile — engineered from Chennai to the world.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

/* JSON-LD structured data for Organization + LocalBusiness */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Propilo",
      url: SITE_URL,
      description:
        "High-performance AI engineering studio. AI agents, web & mobile products, growth engineering.",
      foundingDate: "2024",
      email: "hello@propilo.in",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressCountry: "IN",
      },
      sameAs: [],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Propilo",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "Propilo",
      url: SITE_URL,
      email: "hello@propilo.in",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      priceRange: "$$$$",
      openingHours: "Mo-Fr 09:00-18:00",
    },
  ],
};

import { RevealProvider } from "@/components/propilo/RevealProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        <RevealProvider />
        {children}
      </body>
    </html>
  );
}

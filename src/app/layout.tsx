import type { Metadata, Viewport } from "next";
import { Analytics } from '@vercel/analytics/react';
import { PerformanceMonitor } from '@/components/PerformanceMonitor';
import { AccessibilityProvider } from '@/components/AccessibilityProvider';
import { NavBar } from '@/components/NavBar';
import Script from "next/script";
import "./globals.css";

const ADSENSE_ID = "ca-pub-6747740618786757";
const SITE_URL = "https://kiyke.click";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KxyZ-Intelligence — Strategist. Architect. Builder.",
    template: "%s | KxyZ-Intelligence"
  },
  description: "KxyZ-Intelligence — Multi-disciplinary strategist, infrastructure architect, and builder operating across Cloud, Cybersecurity, Real Estate, Fashion, and Contracting. One identity. Infinite precision.",
  keywords: [
    "KxyZ-Intelligence", "Kelvin Uche", "Strategic Consultant", "Cloud Architecture",
    "Cybersecurity", "Real Estate Development", "Fashion Design", "Infrastructure Builder",
    "Digital Transformation", "kiyke.click", "System Administrator", "DevOps",
    "Zero Trust Security", "Smart Buildings", "Brand Identity"
  ],
  authors: [{ name: "KxyZ-Intelligence", url: SITE_URL }],
  creator: "KxyZ-Intelligence",
  publisher: "KxyZ-Intelligence",
  category: "Technology",
  classification: "Portfolio, Professional Services",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "KxyZ-Intelligence",
    title: "KxyZ-Intelligence — Strategist. Architect. Builder.",
    description: "Cloud infrastructure. Cybersecurity. Real estate. Fashion. Contracting. One identity. Infinite precision.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "KxyZ-Intelligence — Strategist, Architect, Builder",
        type: "image/svg+xml",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kelvzzy",
    creator: "@kelvzzy",
    title: "KxyZ-Intelligence — Strategist. Architect. Builder.",
    description: "Cloud infrastructure. Cybersecurity. Real estate. Fashion. Contracting. One identity. Infinite precision.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    apple: [
      { url: '/apple-icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    google: "google-site-verification-token",
  },
  other: {
    "google-adsense-account": ADSENSE_ID,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#080c18" },
    { media: "(prefers-color-scheme: dark)", color: "#080c18" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Inter font via Google Fonts CDN — avoids Turbopack font module bug */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />

        {/* Google AdSense */}
        <meta name="google-adsense-account" content={ADSENSE_ID} />
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        {/* Structured Data — Person */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "KxyZ-Intelligence",
              alternateName: "Kelvin Uche",
              url: SITE_URL,
              sameAs: [
                "https://x.com/kelvzzy",
                "https://linkedin.com/in/kelvzzy",
                "https://github.com/kelvzzy",
                "https://instagram.com/kelvzzy",
              ],
              jobTitle: "Strategist, Infrastructure Architect & Builder",
              description: "Multi-disciplinary professional across Cloud, Cybersecurity, Real Estate, Fashion, and Contracting.",
              knowsAbout: [
                "Cloud Architecture", "Cybersecurity", "Real Estate Development",
                "Fashion Design", "Infrastructure", "DevOps", "Zero Trust Security"
              ],
            }),
          }}
        />

        {/* Structured Data — WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "KxyZ-Intelligence",
              url: SITE_URL,
              potentialAction: {
                "@type": "SearchAction",
                target: `${SITE_URL}/articles?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <AccessibilityProvider>
          <NavBar />
          <PerformanceMonitor />
          <div style={{ paddingTop: '3.5rem' }}>
            {children}
          </div>
          <Analytics />
        </AccessibilityProvider>
      </body>
    </html>
  );
}

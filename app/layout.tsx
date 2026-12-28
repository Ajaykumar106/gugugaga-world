import type { Metadata } from "next";
import { Coiny, DynaPuff, Poppins } from "next/font/google";
import { SoundProvider } from "@/components/SoundContext";
import { CartProvider } from "@/components/CartContext";
import { CurrencyProvider } from "@/components/CurrencyContext";
import CartDrawer from "@/components/CartDrawer";
import NewsletterPopup from "@/components/home/NewsletterPopup";
import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.gugugagaworld.com'),
  title: {
    default: "Gugu Gaga World — Cute Penguin Plushies & Kawaii Collectibles",
    template: "%s | Gugu Gaga World",
  },
  description:
    "Welcome to Gugu Gaga World — Shop premium kawaii plushies, penguin toys, collectibles, apparel, and cute gifts. Worldwide shipping. Free returns.",
  keywords: [
    "Gugu Gaga",
    "penguin plushie",
    "kawaii plushies",
    "cute toys",
    "collectibles",
    "kawaii gifts",
    "plush toys India",
  ],
  alternates: {
    canonical: 'https://www.gugugagaworld.com',
  },
  openGraph: {
    title: "Gugu Gaga World | Premium Kawaii Plushies & Collectibles",
    description:
      "Shop adorable penguin plushies, kawaii collectibles & gifts. Fast shipping worldwide.",
    url: "https://www.gugugagaworld.com",
    type: "website",
    locale: "en_US",
    siteName: "Gugu Gaga World",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Gugu Gaga World Premium Kawaii Collectibles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gugu Gaga World | Kawaii Plushies & Collectibles",
    description: "Shop premium penguin plushies & kawaii collectibles from Gugu Gaga World.",
    images: ["/opengraph-image.png"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
    other: {
      "google-adsense-account": "ca-pub-6601132231357684",
    },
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
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "name": "Gugu Gaga World",
  "url": "https://www.gugugagaworld.com",
  "logo": "https://www.gugugagaworld.com/images/gugugaga-butterfly-logo.png",
  "description": "Global online store for kawaii penguin plushies, collectibles, keychains, apparel, and cute gifts with worldwide shipping.",
  "email": "gugugagaworld.support@gmail.com",
  "areaServed": "Worldwide",
  "currenciesAccepted": "USD, EUR, GBP, CAD, AUD, INR, IDR, BRL",
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "gugugagaworld.support@gmail.com",
    "contactType": "customer support",
    "availableLanguage": ["English"]
  },
  "hasMerchantReturnPolicy": {
    "@type": "MerchantReturnPolicy",
    "applicableCountry": ["US", "IN", "GB", "CA", "AU"],
    "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
    "merchantReturnDays": 30,
    "returnMethod": "https://schema.org/ReturnByMail"
  },
  "sameAs": [
    "https://youtube.com/@gugugagacn",
    "https://instagram.com/gugugagaworld",
    "https://tiktok.com/@gugugagaworld"
  ]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Gugu Gaga World",
  "url": "https://www.gugugagaworld.com",
  "inLanguage": "en",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://www.gugugagaworld.com/collections?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

const chibiFont = Coiny({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-chibi",
  display: "swap",
});

const bubbleFont = DynaPuff({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${chibiFont.variable} ${bubbleFont.variable} ${poppins.variable}`} data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" />
        {/* Raw AdSense Script for Google Bot Verification (Don't use next/script here as bot crawler misses it) */}
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6601132231357684"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="font-poppins bg-warm-cream text-elegant-charcoal selection:bg-digital-lavender selection:text-elegant-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <CurrencyProvider>
          <CartProvider>
            <SoundProvider>
              {children}
              <CartDrawer />
              <NewsletterPopup />
            </SoundProvider>
          </CartProvider>
        </CurrencyProvider>
        <GoogleAnalytics gaId="G-J3NK60QX7Y" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

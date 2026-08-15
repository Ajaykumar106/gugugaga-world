import type { Metadata } from "next";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gugugagaworld.com'),
  title: "Gugu Gaga World — Cute Penguin Mascot Toys & Collectibles",
  description:
    "Welcome to Gugu Gaga World — a magical arctic universe of cute penguin mascot toys, plush companions, collectibles, apparel, and digital art. Premium quality, worldwide shipping. gugugaa~",
  keywords: [
    "Gugu Gaga",
    "penguin mascot",
    "cute toys",
    "plush toys",
    "collectibles",
    "kawaii",
    "mascot brand",
    "arctic toys",
  ],
  openGraph: {
    title: "Gugu Gaga World | Premium Penguin Mascot Collectibles",
    description:
      "A premium universe of adorable penguin mascot collectibles, plushies, and art. Bring Gugu home today.",
    url: "https://gugugagaworld.com",
    type: "website",
    locale: "en_US",
    siteName: "Gugu Gaga World",
    images: [
      {
        url: "https://gugugagaworld.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gugu Gaga World Premium Collectibles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gugu Gaga World | Collectibles",
    description: "Shop premium penguin mascot toys & collectibles from Gugu Gaga World.",
    images: ["https://gugugagaworld.com/og-image.jpg"],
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
  "@type": "Organization",
  "name": "Gugu Gaga World",
  "url": "https://gugugagaworld.com",
  "logo": "https://gugugagaworld.com/logo.png",
  "description": "Premium penguin mascot collectibles and toys.",
  "sameAs": [
    "https://instagram.com/gugugagaworld",
    "https://tiktok.com/@gugugagaworld",
    "https://twitter.com/gugugagaworld"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" />
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9399972913582268" 
          crossOrigin="anonymous" 
        ></script>
      </head>
      <body className="font-poppins bg-warm-cream text-elegant-charcoal selection:bg-digital-lavender selection:text-elegant-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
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

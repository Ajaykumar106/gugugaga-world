import type { Metadata } from "next";
import { Playfair_Display, Quicksand } from "next/font/google";
import { SoundProvider } from "@/components/SoundContext";
import { CartProvider } from "@/components/CartContext";
import { CurrencyProvider } from "@/components/CurrencyContext";
import CartDrawer from "@/components/CartDrawer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gugugagaworld.vercel.app'),
  title: "Gugugaga World — Cute Penguin Mascot Toys & Collectibles",
  description:
    "Welcome to Gugugaga World — a magical arctic universe of cute penguin mascot toys, plush companions, collectibles, apparel, and digital art. Premium quality, worldwide shipping. gugugaa~",
  keywords: [
    "Gugugaga",
    "penguin mascot",
    "cute toys",
    "plush toys",
    "collectibles",
    "kawaii",
    "mascot brand",
    "arctic toys",
  ],
  openGraph: {
    title: "Gugugaga World | Premium Penguin Mascot Collectibles",
    description:
      "A premium universe of adorable penguin mascot collectibles, plushies, and art. Bring Gugu home today.",
    url: "https://gugugagaworld.vercel.app",
    type: "website",
    locale: "en_US",
    siteName: "Gugugaga World",
    images: [
      {
        url: "https://gugugagaworld.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gugugaga World Premium Collectibles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gugugaga World | Collectibles",
    description: "Shop premium penguin mascot toys & collectibles from Gugugaga World.",
    images: ["https://gugugagaworld.vercel.app/og-image.jpg"],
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
  "name": "Gugugaga World",
  "url": "https://gugugagaworld.vercel.app",
  "logo": "https://gugugagaworld.vercel.app/logo.png",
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
    <html lang="en" className={`${playfair.variable} ${quicksand.variable} light`}>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" />
      </head>
      <body className="bg-warm-cream text-elegant-charcoal font-body-md selection:bg-digital-lavender selection:text-elegant-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <CurrencyProvider>
          <CartProvider>
            <SoundProvider>
              {children}
              <CartDrawer />
            </SoundProvider>
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}

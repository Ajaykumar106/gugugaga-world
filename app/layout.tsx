import type { Metadata } from "next";
import { SoundProvider } from "@/components/SoundContext";
import { CartProvider } from "@/components/CartContext";
import CartDrawer from "@/components/CartDrawer";
import SnowParticles from "@/components/SnowParticles";
import "./globals.css";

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
    title: "Gugugaga World — Cute Penguin Mascot Toys & Collectibles",
    description:
      "A magical arctic universe of cute penguin mascot toys, plush companions, and collectibles.",
    type: "website",
    locale: "en_US",
    siteName: "Gugugaga World",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gugugaga World",
    description:
      "Cute companions from a magical arctic universe. Shop premium penguin mascot toys & collectibles.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <SoundProvider>
            <SnowParticles />
            {children}
            <CartDrawer />
          </SoundProvider>
        </CartProvider>
      </body>
    </html>
  );
}

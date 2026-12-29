import type { Metadata } from 'next';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import { YouTubeIcon, DiscordIcon, CoffeeIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Contact Us & Official Community',
  description:
    'Get in touch with Gugu Gaga World customer support or connect on our official @GuguGagaCN YouTube channel, Discord server, and Buy Me a Coffee.',
  alternates: {
    canonical: 'https://www.gugugagaworld.com/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <ProductNav />
      <div className="w-full bg-white min-h-screen">
        <main className="max-w-4xl mx-auto px-4 md:px-margin-desktop py-20 md:py-28">
          <h1 className="font-chibi text-4xl md:text-6xl text-elegant-charcoal text-center mb-4">
            Contact Gugu Gaga World
          </h1>
          <p className="font-body-md text-elegant-charcoal/70 text-center mb-14 text-base md:text-lg max-w-2xl mx-auto">
            Have a question about an order, worldwide shipping, returns, or our official community? We&apos;re here to help!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 mb-14">
            <div className="text-elegant-charcoal/80 leading-relaxed font-body-md">
              <h2 className="font-bubble text-2xl text-elegant-charcoal mb-4">Customer Support</h2>
              <p className="mb-6 text-base">
                Email us anytime regarding order tracking, 30-day returns/replacements, or plushie product questions.
              </p>

              <div className="mb-6">
                <strong className="text-elegant-charcoal text-base font-bold block mb-1">
                  Support Email:
                </strong>
                <a
                  href="mailto:gugugagaworld.support@gmail.com"
                  className="text-[#00A896] font-semibold hover:underline"
                >
                  gugugagaworld.support@gmail.com
                </a>
              </div>

              <div className="mb-6">
                <strong className="text-elegant-charcoal text-base font-bold block mb-1">
                  Support Hours:
                </strong>
                Monday – Saturday: 9:00 AM – 6:00 PM (Replies within 24 business hours)
              </div>
            </div>

            <div className="bg-[#FAFDFC] p-8 rounded-3xl border border-gray-100 text-elegant-charcoal/80">
              <h2 className="font-bubble text-xl text-elegant-charcoal mb-3">
                Fastest Way to Reach Us
              </h2>
              <p className="mb-6 text-sm leading-relaxed">
                For existing order inquiries, include your Order Number (e.g. <strong>#1001</strong>) and checkout email so we can assist immediately.
              </p>
              <a
                href="mailto:gugugagaworld.support@gmail.com"
                className="font-bubble inline-block bg-elegant-charcoal text-white rounded-full py-3.5 px-8 text-xs md:text-sm uppercase tracking-wider hover:bg-[#00A896] transition-colors shadow-sm"
              >
                Email Support
              </a>
            </div>
          </div>

          {/* Official Community Links */}
          <div className="bg-[#FFFDF8] border border-amber-100 rounded-3xl p-8 text-center">
            <h2 className="font-chibi text-2xl md:text-3xl text-elegant-charcoal mb-3">
              Join the Official Gugu Gaga Community
            </h2>
            <p className="text-sm text-elegant-charcoal/70 mb-6 max-w-xl mx-auto">
              Follow our latest animations on YouTube, chat with fellow fans on Discord, or support our team on Buy Me a Coffee.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://www.youtube.com/@GuguGagaCN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FF0000] hover:bg-[#d90000] text-white font-bubble text-xs uppercase tracking-wider shadow-sm transition-colors"
              >
                <YouTubeIcon className="w-4 h-4" />
                YouTube @GuguGagaCN
              </a>
              <a
                href="https://discord.gg/aWvTmu3hyW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#5865F2] hover:bg-[#4752C4] text-white font-bubble text-xs uppercase tracking-wider shadow-sm transition-colors"
              >
                <DiscordIcon className="w-4 h-4" />
                Gugu Gaga Discord
              </a>
              <a
                href="https://buymeacoffee.com/gugugagacn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFDD00] hover:bg-[#f5d000] text-elegant-charcoal font-bubble text-xs uppercase tracking-wider shadow-sm transition-colors"
              >
                <CoffeeIcon className="w-4 h-4" />
                Buy Me a Coffee
              </a>
            </div>
          </div>
        </main>
      </div>
      <ProductFooter />
    </>
  );
}

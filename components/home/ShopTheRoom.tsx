import React from 'react';
import Link from 'next/link';

export default function ShopTheRoom() {
  return (
    <section className="py-section-gap px-margin-desktop max-w-container-max-width mx-auto max-md:px-margin-mobile">
      <div className="mb-16">
        <h2 className="font-headline-lg text-headline-lg text-elegant-charcoal mb-4">Shop the Room</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Curated pairings for a cohesive sanctuary aesthetic.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Large Feature Card */}
        <div className="md:col-span-7 aspect-[4/5] relative rounded-lg overflow-hidden group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Penguin Plushie Lifestyle"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhFvMNO1QLyQZppepK0mlFmxBfH6u33-z4rFnTK9xalbf8OZxTTh5lfrtyGOw82PdjOVTNAwP2R4QROR0u9UfpF0eTpy_l8aXD4vSw1J8YxViNwMVUxUmefjpE10HH0QTB1js5sIrgVsPR9let024z49R5N2BOAVdFv7_YQtuWP1CLm18c4N1-1x3HX-pNACfth33S6H_ls0RFROd-Vq3TOkTCbM-KNWJFbp_kBH_R1On8sMUgQMmckSXp2NzVRyHJ1Ntk0VNl4j4"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-elegant-charcoal/60 to-transparent flex flex-col justify-end p-10">
            <span className="inline-block bg-soft-sage text-white px-3 py-1 rounded-full text-label-sm font-label-sm w-fit mb-4">Best Seller</span>
            <h3 className="font-headline-md text-headline-md text-white mb-2">The OG Penguin Hoodie</h3>
            <p className="text-white/80 mb-6 font-body-md">Architectural softness for your workspace.</p>
            <Link href="/products/pipsy-penguin" className="bg-white text-elegant-charcoal w-fit px-6 py-2 rounded-full font-label-lg text-label-lg squish-effect inline-block text-center">Shop Now — $89</Link>
          </div>
        </div>

        {/* Vertical Cards */}
        <div className="md:col-span-5 grid grid-rows-2 gap-gutter">
          <div className="bg-surface-container-low rounded-lg p-8 flex flex-col justify-between group overflow-hidden relative min-h-[240px]">
            <div className="relative z-10">
              <h3 className="font-headline-md text-headline-md text-elegant-charcoal mb-2">Silk-Touch Apparel</h3>
              <p className="font-body-md text-on-surface-variant mb-4">Oversized loungewear in Digital Lavender.</p>
              <Link className="text-primary font-label-lg flex items-center gap-1 hover:gap-2 transition-all" href="/collections">
                Explore apparel <span className="material-symbols-outlined">chevron_right</span>
              </Link>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Luxury Apparel"
              className="absolute bottom-[-10%] right-[-10%] w-2/3 h-auto object-contain transition-transform group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiGQMDbD2qipsvL8vtBHW3FOBMLmjhuanqNoOdO7zlN9BCmW03gyc2_EZgPtsi87exnhBedLry3H_-u7rDQOYyok_EFUZxUZlcU6ZqepC-D_unQw8nB3sWgorXiRUxIa6kQncpZLbAWQI6vqLqTESK2P5GIoNy2deOo2bzq6BH6fuxxPDpE1HXxid89RJFZ4tCygcfrB3cprfPRXDFu3a1jIEy2vXfBDUAM5nXTtkN4a4ser18PHYPrVrY2AGgMR-s_FsgOFuZlsw"
            />
          </div>
          <div className="bg-secondary-container/30 rounded-lg p-8 flex flex-col justify-between group overflow-hidden relative min-h-[240px]">
            <div className="relative z-10">
              <h3 className="font-headline-md text-headline-md text-elegant-charcoal mb-2">Curated Accessories</h3>
              <p className="font-body-md text-on-surface-variant mb-4">Emotional accents for your everyday.</p>
              <Link className="text-primary font-label-lg flex items-center gap-1 hover:gap-2 transition-all" href="/collections">
                View all <span className="material-symbols-outlined">chevron_right</span>
              </Link>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Premium Accessories"
              className="absolute bottom-[-20%] right-[-10%] w-3/4 h-auto object-contain transition-transform group-hover:rotate-6"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkNYTJbV4lYgFI9cY6abQSKJnKDqVM69eVBl2ospaalo7afBdgpsa4AelwWe-uNFXlMngw65vH3aSPLsvs6CGRgasLp2F9yzKtbPKHuMmHv4FuYcBxKJrJBwAK0Htc0OUBifgSOHC48L9NQC19zMPXah3mrP_V1JP0OppcKvF_w5lMpmzkjwkNpmvZifDYkrQznDYXeIrurG9DZjwtsHOnxxki0LOIRcEDNPjBAiRrvZvfe6ocWFoT6nZlwtkqRdnd459ueS17IMM"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

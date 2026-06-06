"use client";

import React, { useState } from 'react';

export default function HeroGallery({ images: propImages }: { images?: Array<{ url: string; altText?: string }> | string[] }) {
  const defaultImages = [
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRKmzH5YZ1Z0b-JUfsWqjmhxmB_VgAsLVpBNYmr-lCXf-yONDmN7xZxusOlsWwu0BjMJe48e_r9s9CiEbrV77U5sV6maRwNXfGWhbn-caMC--MxAOM3r6EjIfeSx-GFEOBTh4WH_IILRcuRL4_hiycosk-m8zP1hWHyOjqOKEaORg3DkW4MvkqrTqKH_R6jTIPqcDXMO3blkokPo5qWkfnG9op4OLF8Sj7TJ0TJ6mr_GYJcqneifC-7L651KeTGoJWNMHZsIey1PU",
      alt: "Gugugaga Penguin Plushie Hero"
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDq22gDBjt-dqA10UNXGZmyhXU24bWVsykIVBEcxKBFeAaWmI66nuO24Z48KBlTWsFeAt5EJDGMKtErR-YnSLYt5fCG9R0eOBwfDvUqjOb0D35ZzFnG4Wh08db2gmunN35AN_qA3xqlBUSozTILb-A5GMUXKH79E70Hjq-0048v651-RWBncv66JdR3Qi_jRuI-qvwdbFRm-8vcOWfPTZYEeKcWhMKf9MSTfMAg8qYthdBBFD0c-eNmtQHxTygs5YYlQJ2Wwuae0eE",
      alt: "Detail 1"
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFoCadxX7ecR2Modiqp1-O_xeuR_WKX0jQlD9CPzJs1RHSvbbiL5688OdNOaeDWubgRJiCrYZt5d_6baY3EoP3sR058978JM2xRSeLyWlfZucRsGpbm9ebrC9JWj8EjFFBn7M2xwIh1Zd7DBEfML83-BNHhjK7HsKs_ZF4LEYyaLscNNgMxYTcA3OfszGr76CAzbY_8q7e2r7oxgg5zhUuZP3BV2_lCLFbifalMXHQNhxHILmXd2DAkfgTN4mEnQkl3xpRvqh1jfw",
      alt: "Detail 2"
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCngQrVC2W_LQcf3UBeT0QPKta5ooPTR3VkaeMxoN_qUjrHtW13NRN3hBv9YDBBx6cghkfC2nZH7AQDX0f06XWtkHvJ96FFauVqFY5eGvUANf8d7lQy6iTkTfJqPSHRwWndL4rBkeTVeHGUYTNPNLcOj0z23l3Qp1Jkd_K4fk9CP8LROM9KAhdFLN8lz0USSPQLwORicscHD_HwKpFybxZEFH_cIE_bA5-sBbsrlNOO9aBfELKsE0WumnGpSw8Gpob4yc9jOAHIbuc",
      alt: "Detail 3"
    }
  ];

  const images = propImages && propImages.length > 0
    ? propImages.map((img) => typeof img === 'string' ? { src: img, alt: "Product Image" } : { src: img.url, alt: img.altText || "Product Image" })
    : defaultImages;

  const [mainImage, setMainImage] = useState(images[0]);

  React.useEffect(() => {
    setMainImage(images[0]);
  }, [images[0]?.src]);


  return (
    <div className="space-y-6">
      <div className="rounded-xl overflow-hidden glass-effect shadow-sm squish-hover aspect-square transition-all duration-300">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          alt={mainImage.alt} 
          className="w-full h-full object-cover" 
          src={mainImage.src} 
        />
      </div>
      <div className="grid grid-cols-4 gap-4">
        {images.map((img, idx) => (
          <div 
            key={idx}
            className={`aspect-square rounded-lg overflow-hidden glass-effect cursor-pointer transition-opacity ${mainImage.src === img.src ? 'border-2 border-primary opacity-100' : 'opacity-60 hover:opacity-100'}`}
            onClick={() => setMainImage(img)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={img.alt} className="w-full h-full object-cover" src={img.src} />
          </div>
        ))}
        {/* Video placeholder as per design */}
        <div className="aspect-square rounded-lg bg-primary-container flex flex-col items-center justify-center cursor-pointer text-primary hover:bg-digital-lavender transition-colors">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>videocam</span>
          <span className="text-[10px] font-bold uppercase mt-1">Video</span>
        </div>
      </div>
    </div>
  );
}

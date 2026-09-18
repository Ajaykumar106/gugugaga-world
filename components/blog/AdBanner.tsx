import React from 'react';

export default function AdBanner() {
  return (
    <div className="w-full bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-center p-6 my-8 min-h-[120px]">
      <div className="text-center text-gray-400">
        <p className="font-bold uppercase tracking-widest text-xs mb-2">Advertisement</p>
        <p className="text-sm">
          {/* AdSense Code Goes Here */}
          &lt;ins className="adsbygoogle"
               style={{ display: 'block' }}
               data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
               data-ad-slot="XXXXXXXXXX"
               data-ad-format="auto"
               data-full-width-responsive="true"&gt;&lt;/ins&gt;
        </p>
        <p className="text-xs mt-2 italic text-gray-400">Replace with your real Google AdSense code in components/blog/AdBanner.tsx</p>
      </div>
    </div>
  );
}
"use client";

import React from 'react';

const VIDEOS = [
  { id: 1, src: '/videos/sample_video_1.mp4', title: 'Fluffy Capybara Unboxing' },
  { id: 2, src: '/videos/sample_video_2.mp4', title: 'Kawaii Desk Setup' },
  { id: 3, src: '/videos/sample_video_3.mp4', title: 'Squishy Penguin Test' },
];

export default function ProductVideoGallery() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div className="text-center mb-10">
          <h2 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-black uppercase tracking-wider mb-4">
            PRODUCT SHOWCASE
          </h2>
          <p className="font-body-md text-elegant-charcoal/70 max-w-2xl mx-auto">
            See our cutest plushies and accessories in action before you buy. 
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VIDEOS.map((video) => (
            <div key={video.id} className="group relative aspect-[9/16] bg-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer">
              
              {/* Fallback/Mock Video Element */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFDAC1] to-[#B5EAD7] flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-6xl drop-shadow-md">play_circle</span>
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                <h3 className="text-white font-bold text-lg">{video.title}</h3>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

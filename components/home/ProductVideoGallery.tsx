"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { YouTubeIcon, DiscordIcon, CoffeeIcon } from '../Icons';

const VIDEOS = [
  { id: 1, ytid: 'fApS53kxGQc', title: 'Gugu Gaga Cute Mobile Surprise' },
  { id: 2, ytid: '2MtKJ8shJiU', title: 'Gugu Gaga Funny Cute Emotion' },
  { id: 3, ytid: 'v6uhOQKiQNY', title: 'Gugu Gaga Hand Bath' },
  { id: 4, ytid: 'XDEN3jkJPfQ', title: 'Gugu Gaga Runs From Duck' },
  { id: 5, ytid: '6EhKa8W0vl8', title: 'Gugu Gaga Cry in Mud' },
  { id: 6, ytid: '31jw3lyb_MI', title: 'Gugu Gaga Cute Boating' },
];

export default function ProductVideoGallery() {
  const [playingId, setPlayingId] = useState<number | null>(null);

  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      <div className="w-full max-w-full mx-auto px-0">
        <div className="text-center mb-10 px-4">
          <a
            href="https://www.youtube.com/@GuguGagaCN"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors font-bubble text-xs uppercase tracking-wider mb-4 shadow-sm"
          >
            <YouTubeIcon className="w-4 h-4" />
            Official YouTube &bull; @GuguGagaCN
          </a>
          <h2 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-black uppercase tracking-wider mb-3">
            WATCH GUGU GAGA &amp; JOIN THE COMMUNITY
          </h2>
          <p className="font-body-md text-elegant-charcoal/70 max-w-2xl mx-auto">
            Watch viral Gugu Gaga moments from our official YouTube channel, hang out on Discord, and explore the plushies inspired by every clip!
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-5 px-4 md:px-margin-desktop max-w-container-max-width mx-auto">
          {VIDEOS.map((video) => (
            <div
              key={video.id}
              className="group relative w-full aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-lg border-[2px] md:border-[4px] border-white"
            >
              {playingId === video.id ? (
                <iframe
                  className="absolute inset-0 w-full h-full pointer-events-auto"
                  src={`https://www.youtube.com/embed/${video.ytid}?autoplay=1&loop=1&playlist=${video.ytid}&controls=1&mute=0&rel=0&modestbranding=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  aria-label={`Play ${video.title}`}
                  onClick={() => setPlayingId(video.id)}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={`https://img.youtube.com/vi/${video.ytid}/hqdefault.jpg`}
                    alt={video.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 260px, 320px"
                    unoptimized
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3 text-left">
                    <span className="text-[11px] md:text-xs font-semibold text-white line-clamp-2 leading-snug">
                      {video.title}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-black/60 rounded-full flex items-center justify-center group-hover:bg-red-600 transition-colors shadow-lg">
                      <svg
                        aria-hidden="true"
                        className="w-6 h-6 text-white ml-0.5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Official YouTube Channel, Discord & Buy Me a Coffee Hub */}
        <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mt-10">
          <div className="bg-[#FAFDFC] border border-gray-100 rounded-3xl p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="text-center lg:text-left max-w-xl">
              <h3 className="font-chibi text-xl md:text-2xl text-elegant-charcoal mb-1.5">
                Connect With Official Gugu Gaga Channels
              </h3>
              <p className="text-xs md:text-sm text-elegant-charcoal/70">
                Subscribe to <strong>@GuguGagaCN</strong> for new animations, chat with fans in our official Discord server, or fuel future creations on Buy Me a Coffee!
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.youtube.com/@GuguGagaCN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FF0000] hover:bg-[#d90000] text-white font-bubble text-xs uppercase tracking-wider shadow-sm transition-all hover:scale-105"
              >
                <YouTubeIcon className="w-4 h-4" />
                YouTube @GuguGagaCN
              </a>
              <a
                href="https://discord.gg/aWvTmu3hyW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#5865F2] hover:bg-[#4752C4] text-white font-bubble text-xs uppercase tracking-wider shadow-sm transition-all hover:scale-105"
              >
                <DiscordIcon className="w-4 h-4" />
                Join Discord
              </a>
              <a
                href="https://buymeacoffee.com/gugugagacn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFDD00] hover:bg-[#f5d000] text-elegant-charcoal font-bubble text-xs uppercase tracking-wider shadow-sm transition-all hover:scale-105"
              >
                <CoffeeIcon className="w-4 h-4" />
                Buy Me a Coffee
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

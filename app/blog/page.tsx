import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import AdBanner from '@/components/blog/AdBanner';
import { ArrowForwardIcon } from '@/components/Icons';
import { BLOG_POSTS } from './data';

export const metadata: Metadata = {
  title: 'The Gugu Gaga Journal — Official Gugu Gaga Penguin Stories, Art & Guides',
  description:
    'Explore the official Gugu Gaga World blog: Gugu Gaga penguin lore, pastel Gugu Gaga art, kawaii room decor guides, gift ideas, and cozy lifestyle stories.',
  keywords: [
    'Gugu Gaga',
    'Gugu Gaga blog',
    'Gugu Gaga penguin',
    'Gugu Gaga World',
    'Gugu Gaga art',
    'Gugu Gaga plushies guide',
  ],
  alternates: {
    canonical: 'https://www.gugugagaworld.com/blog',
  },
  openGraph: {
    title: 'The Gugu Gaga Journal | Official Gugu Gaga World Blog & Art',
    description:
      'Stories, kawaii styling guides, and storybook artwork from the world of Gugu Gaga.',
    url: 'https://www.gugugagaworld.com/blog',
    type: 'website',
    images: [
      {
        url: '/images/art/gugugaga-family-crew.jpg',
        width: 1200,
        height: 675,
        alt: 'The Gugu Gaga Journal — Gugu Gaga World Blog',
      },
    ],
  },
};

const ART_STRIP = [
  {
    src: '/images/art/gugugaga-summer-icecream.jpg',
    alt: 'Gugu Gaga penguin and friend cooling off with waffle ice cream cones and watermelon',
  },
  {
    src: '/images/art/gugugaga-lotus-rain.jpg',
    alt: 'Gugu Gaga penguin holding a lotus leaf umbrella in gentle rain puddles',
  },
  {
    src: '/images/art/gugugaga-blue-hydrangea.jpg',
    alt: 'Gugu Gaga penguin winking with a daisy crown in blue hydrangea flowers',
  },
  {
    src: '/images/art/gugugaga-paper-boat.jpg',
    alt: 'Gugu Gaga penguin sailing in a paper boat on sunny ocean waves',
  },
];

export default function BlogPage() {
  const featuredPost =
    BLOG_POSTS.find((p) => p.slug === 'who-is-gugu-gaga-viral-penguin-guide') || BLOG_POSTS[0];
  const remainingPosts = BLOG_POSTS.filter((p) => p.slug !== featuredPost?.slug);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'The Gugu Gaga Journal',
    url: 'https://www.gugugagaworld.com/blog',
    description:
      'Official Gugu Gaga World journal covering Gugu Gaga penguin collectibles, storybook art, kawaii room inspiration, and gifting guides.',
    blogPost: BLOG_POSTS.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.excerpt,
      url: `https://www.gugugagaworld.com/blog/${p.slug}`,
      image: `https://www.gugugagaworld.com${p.image}`,
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <ProductNav />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 w-full">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[#00A896] font-bubble font-semibold tracking-[0.2em] uppercase text-xs md:text-sm mb-3">
            The Official Gugu Gaga Journal
          </p>
          <h1 className="text-4xl md:text-6xl font-chibi text-elegant-charcoal mb-5">
            Gugu Gaga Stories &amp; Inspiration
          </h1>
          <p className="text-stone-600 max-w-2xl mx-auto text-base md:text-lg">
            Dive into the world of <strong>Gugu Gaga</strong> — pastel storybook artwork, cozy kawaii room guides, and heartwarming updates from the <strong>Gugu Gaga penguin</strong> family.
          </p>
        </div>

        {/* Featured Pillar Article */}
        {featuredPost && (
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 bg-white rounded-[2rem] overflow-hidden shadow-md hover:shadow-xl border border-stone-100 transition-all duration-300 mb-12"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] bg-[#FFFDF8] overflow-hidden">
              <Image
                src={featuredPost.image}
                alt={featuredPost.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 bg-[#00A896] text-white font-bubble px-4 py-1.5 rounded-full text-xs uppercase tracking-wider shadow">
                Featured &bull; {featuredPost.category}
              </span>
            </div>
            <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-center">
              <time className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                {featuredPost.date}
              </time>
              <h2 className="font-bubble text-2xl md:text-3xl font-bold text-elegant-charcoal leading-snug mb-4 group-hover:text-[#00A896] transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-6">
                {featuredPost.excerpt}
              </p>
              <span className="font-bubble text-xs md:text-sm uppercase tracking-wider text-[#00A896] inline-flex items-center gap-1.5">
                Read Gugu Gaga Story
                <ArrowForwardIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        )}

        <AdBanner />

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {remainingPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-sm border border-stone-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <article className="flex flex-col h-full">
                <div className="block relative aspect-[4/4] overflow-hidden bg-[#F3F8FB]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-1 rounded-full text-xs font-bubble uppercase tracking-wider text-elegant-charcoal shadow-sm">
                    {post.category}
                  </div>
                </div>

                <div className="p-7 flex flex-col flex-grow">
                  <time className="text-xs text-stone-400 font-semibold uppercase tracking-wider mb-2">
                    {post.date}
                  </time>
                  <h2 className="text-xl font-bubble font-bold text-elegant-charcoal leading-snug line-clamp-2 mb-3 group-hover:text-[#00A896] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Gugu Gaga Art Moments Strip */}
        <section className="mt-20 pt-14 border-t border-stone-200/80">
          <div className="text-center mb-8">
            <span className="text-[#00A896] font-bubble text-xs uppercase tracking-[0.2em] block mb-2">
              Gugu Gaga Art Gallery
            </span>
            <h2 className="font-chibi text-2xl md:text-4xl text-elegant-charcoal">
              Snapshots From Gugu Gaga World
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {ART_STRIP.map((art) => (
              <div
                key={art.src}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-sm border border-white bg-white group"
              >
                <Image
                  src={art.src}
                  alt={art.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      <ProductFooter />
    </div>
  );
}

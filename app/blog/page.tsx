import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata = {
  title: "The Kawaii Journal | Gugu Gaga World Blog",
  description: "Read about the latest trends in kawaii aesthetic, lifestyle tips, and behind-the-scenes at Gugu Gaga World.",
};

const BLOG_POSTS = [
  {
    id: 1,
    title: "How to Create the Perfect Kawaii Aesthetic Room",
    excerpt: "Transform your space into a comforting sanctuary with these 5 simple interior design tips focusing on soft lighting and plushie placement.",
    date: "June 15, 2026",
    category: "Lifestyle",
    image: "/images/hero.png"
  },
  {
    id: 2,
    title: "Meet the Team: The Designers Behind Our Premium Plushies",
    excerpt: "Take an exclusive look behind the scenes at how we sketch, prototype, and manufacture the softest companions in the world.",
    date: "June 02, 2026",
    category: "Behind the Scenes",
    image: "/images/lifestyle.png"
  },
  {
    id: 3,
    title: "The Psychological Benefits of Plush Toys for Adults",
    excerpt: "Why more and more adults are turning to plushies for emotional support, stress relief, and better sleep.",
    date: "May 28, 2026",
    category: "Wellness",
    image: "/images/texture.png"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <ProductNav />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="text-center mb-16">
          <p className="text-digital-lavender font-bold tracking-widest uppercase text-sm mb-4">
            The Kawaii Journal
          </p>
          <h1 className="text-4xl md:text-6xl font-serif font-medium tracking-tight text-stone-900 mb-6">
            Stories & Inspiration
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Dive into our world of soft aesthetics, lifestyle guides, and the latest updates from the Gugu Gaga family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="group flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
              <Link href={`/blog/${post.id}`} className="block relative aspect-[4/3] overflow-hidden bg-stone-100">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-stone-200">
                    <span className="text-stone-400">No Image</span>
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-stone-800">
                  {post.category}
                </div>
              </Link>
              
              <div className="p-8 flex flex-col flex-grow">
                <time className="text-sm text-stone-400 font-medium mb-3">{post.date}</time>
                <Link href={`/blog/${post.id}`} className="block group-hover:text-digital-lavender transition-colors mb-4">
                  <h2 className="text-2xl font-serif font-medium text-stone-900 leading-snug line-clamp-2">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-stone-500 leading-relaxed line-clamp-3 mb-6 flex-grow">
                  {post.excerpt}
                </p>
                <Link 
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-stone-900 group-hover:text-digital-lavender transition-colors mt-auto"
                >
                  Read More 
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <ProductFooter />
    </div>
  );
}

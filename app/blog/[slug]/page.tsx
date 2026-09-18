import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import AdBanner from '@/components/blog/AdBanner';
import { BLOG_POSTS } from '../data';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);
  if (!post) return { title: 'Post Not Found' };
  
  return {
    title: `${post.title} | Gugu Gaga World Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);
  
  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <ProductNav />
      
      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        {/* Article Header */}
        <header className="mb-12 text-center">
          <div className="inline-block bg-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-digital-lavender border border-stone-200 mb-6">
            {post.category}
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-medium tracking-tight text-stone-900 mb-6 leading-tight">
            {post.title}
          </h1>
          <time className="text-stone-400 font-medium">{post.date}</time>
        </header>

        {/* Hero Image */}
        <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden mb-12 bg-stone-100 shadow-sm border border-stone-100">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <AdBanner />

        {/* Article Content */}
        <article 
          className="prose prose-lg prose-stone max-w-none prose-headings:font-serif prose-headings:font-medium prose-a:text-digital-lavender hover:prose-a:text-stone-900 transition-colors"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <AdBanner />

        {/* Back to Blog */}
        <div className="mt-16 pt-8 border-t border-stone-200 text-center">
          <Link href="/blog" className="inline-flex items-center gap-2 text-stone-500 hover:text-stone-900 font-medium transition-colors">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Journal
          </Link>
        </div>
      </main>

      <ProductFooter />
    </div>
  );
}

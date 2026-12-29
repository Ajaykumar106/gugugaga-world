import React from 'react';
import { Metadata } from 'next';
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);
  if (!post) return { title: 'Post Not Found' };

  const canonical = `https://www.gugugagaworld.com/blog/${post.slug}`;

  return {
    title: `${post.title} | Gugu Gaga World`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonical,
      type: 'article',
      images: [
        {
          url: post.image,
          alt: post.imageAlt,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const morePosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const articleUrl = `https://www.gugugagaworld.com/blog/${post.slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `https://www.gugugagaworld.com${post.image}`,
    url: articleUrl,
    author: {
      '@type': 'Organization',
      name: 'Gugu Gaga World',
      url: 'https://www.gugugagaworld.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Gugu Gaga World',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.gugugagaworld.com/images/gugugaga-butterfly-logo.png',
      },
    },
    keywords: post.keywords.join(', '),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <ProductNav />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 w-full">
        {/* Article Header */}
        <header className="mb-10 text-center">
          <div className="inline-block bg-white px-4 py-1.5 rounded-full text-xs font-bubble uppercase tracking-wider text-[#00A896] border border-stone-200 mb-5 shadow-sm">
            {post.category}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bubble font-bold tracking-tight text-elegant-charcoal mb-4 leading-tight">
            {post.title}
          </h1>
          <time className="text-sm text-stone-400 font-semibold uppercase tracking-wider">
            {post.date}
          </time>
        </header>

        {/* Uncropped Storybook Art Hero Frame (soft blurred backdrop + crisp full artwork) */}
        <div className="relative w-full h-[340px] sm:h-[440px] md:h-[520px] rounded-3xl overflow-hidden mb-12 bg-[#EEF5FA] shadow-md border border-white">
          <Image
            src={post.image}
            alt=""
            fill
            aria-hidden="true"
            className="object-cover scale-110 blur-2xl opacity-45"
          />
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(max-width: 900px) 95vw, 860px"
            className="object-contain p-3 sm:p-5 drop-shadow-lg"
          />
        </div>

        <AdBanner />

        {/* Article Content */}
        <article
          className="prose prose-lg prose-stone max-w-none bg-white rounded-3xl p-6 sm:p-10 md:p-12 shadow-sm border border-stone-100 prose-headings:font-bubble prose-headings:text-elegant-charcoal prose-a:text-[#00A896] prose-a:font-bold hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <AdBanner />

        {/* Related Gugu Gaga Stories */}
        {morePosts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-stone-200">
            <h2 className="font-chibi text-2xl md:text-3xl text-elegant-charcoal text-center mb-8">
              More Gugu Gaga Stories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {morePosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative aspect-square bg-[#EEF5FA] overflow-hidden">
                    <Image
                      src={related.image}
                      alt={related.imageAlt}
                      fill
                      sizes="(max-width: 640px) 90vw, 280px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bubble text-sm font-bold text-elegant-charcoal line-clamp-2 group-hover:text-[#00A896] transition-colors">
                      {related.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back to Blog */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="font-bubble inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-stone-200 text-elegant-charcoal hover:border-[#00A896] hover:text-[#00A896] text-xs uppercase tracking-wider shadow-sm transition-colors"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Gugu Gaga Journal
          </Link>
        </div>
      </main>

      <ProductFooter />
    </div>
  );
}

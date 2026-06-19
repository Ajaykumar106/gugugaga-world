"use client";

import React from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-warm-cream px-6 text-center">
      <div className="mb-8">
        <span className="text-7xl">🐧</span>
      </div>
      <h1 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-bold mb-4">
        Oops! Something went wrong
      </h1>
      <p className="font-body-md text-lg text-elegant-charcoal/70 max-w-md mb-8">
        Our little penguin stumbled. Don&apos;t worry, we&apos;re on it!
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="px-8 py-3 bg-digital-lavender text-white rounded-full font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-8 py-3 bg-white text-elegant-charcoal rounded-full font-bold uppercase tracking-widest border border-elegant-charcoal/20 hover:bg-surface-container transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

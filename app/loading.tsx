export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-warm-cream">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-digital-lavender/20 rounded-full animate-spin border-t-digital-lavender"></div>
        <span className="absolute inset-0 flex items-center justify-center text-2xl">🐧</span>
      </div>
      <p className="mt-6 font-headline-md text-elegant-charcoal/60 uppercase tracking-widest text-sm animate-pulse">
        Loading cute things...
      </p>
    </div>
  );
}

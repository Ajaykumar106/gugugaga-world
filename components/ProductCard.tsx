'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from './CartContext';
import { useSound } from './SoundContext';
import './ProductCard.css';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
  category: string;
  variantId?: string;
  handle: string;
}

/* ------------------------------------------------------------------ */
/*  Inline SVG — Shopping bag icon                                     */
/* ------------------------------------------------------------------ */

function CartIcon() {
  return (
    <svg
      className="product-card__cta-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* bag body */}
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      {/* bag top line */}
      <line x1="3" y1="6" x2="21" y2="6" />
      {/* handles */}
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function ProductCard({
  name,
  price,
  image,
  category,
  variantId,
  handle,
}: ProductCardProps) {
  const { addToCart, isLoading } = useCart();
  const { playClickSound, playHoverSound } = useSound();

  const handleAddToCart = () => {
    if (variantId) {
      playClickSound();
      addToCart(variantId, 1);
    }
  };
  return (
    <article className="product-card">
      {/* ── Image ───────────────────────────────────── */}
      <Link href={`/products/${handle}`} className="product-card__image-wrapper">
        <Image
          className="product-card__image"
          src={image}
          alt={name}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
        <span className="product-card__badge">{category}</span>
      </Link>

      {/* ── Body ────────────────────────────────────── */}
      <div className="product-card__body">
        <Link href={`/products/${handle}`} style={{ textDecoration: 'none' }}>
          <h3 className="product-card__name">{name}</h3>
        </Link>
        <p className="product-card__price">{price}</p>

        <button 
          className="product-card__cta" 
          type="button" 
          onClick={handleAddToCart}
          onMouseEnter={playHoverSound}
          disabled={!variantId || isLoading}
        >
          <CartIcon />
          {isLoading ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}

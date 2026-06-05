'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/lib/shopify';
import './ProductCard.css';

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
  category: string;
  variantId?: string;
  handle: string;
}

export default function ProductCard({
  name,
  price,
  image,
  category,
  variantId,
  handle,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <Link href={`/products/${handle}`} className="product-card__image-wrapper">
        <Image
          className="product-card__image"
          src={image}
          alt={name}
          fill
          sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 25vw"
        />
      </Link>

      <div className="product-card__body">
        <Link href={`/products/${handle}`} className="product-card__name-link">
          <h3 className="product-card__name">{name}</h3>
        </Link>
        <div className="product-card__bottom">
          <span className="product-card__price">{price}</span>
          <Link href={`/products/${handle}`} className="product-card__cart-btn">
            Cart
          </Link>
        </div>
      </div>
    </article>
  );
}

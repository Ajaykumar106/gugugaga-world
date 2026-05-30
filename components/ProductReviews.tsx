'use client';

import './ProductReviews.css';

interface ProductReviewsProps {
  productTitle: string;
}

export default function ProductReviews({ productTitle }: ProductReviewsProps) {
  return (
    <div className="product-reviews-section">
      <h2 className="product-reviews-heading">Customer Reviews</h2>
      
      <div className="product-reviews-summary">
        <div className="product-reviews-stars">
          ★★★★★
        </div>
        <p className="product-reviews-count">0 Reviews</p>
      </div>

      <div className="product-reviews-empty">
        <div className="product-reviews-empty-icon">⭐</div>
        <h3>Be the first to review this product</h3>
        <p>Share your magical experience with {productTitle} to help other adventurers!</p>
        <button className="btn-secondary" style={{ marginTop: '1.5rem' }}>Write a Review</button>
      </div>
    </div>
  );
}

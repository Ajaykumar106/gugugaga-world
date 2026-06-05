'use client';

import { useState, useTransition } from 'react';
import { submitNewsletter } from '@/app/actions/newsletter';
import './Footer.css';

export default function Footer() {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      const result = await submitNewsletter(formData);
      if (result?.error) {
        setMessage({ type: 'error', text: result.error });
      } else if (result?.success) {
        setMessage({ type: 'success', text: result.success });
      }
    });
  };

  return (
    <footer className="premium-footer" id="footer">
      <div className="premium-footer__background-effects">
        <div className="premium-footer__glow premium-footer__glow--left" />
        <div className="premium-footer__glow premium-footer__glow--right" />
        <div className="premium-footer__particles" />
      </div>

      <div className="premium-footer__inner">
        {/* Newsletter & Trust Badges Row */}
        <div className="premium-footer__top-row">
          <div className="premium-footer__newsletter">
            <h3 className="premium-footer__newsletter-title">Join the Gugu Family</h3>
            <p className="premium-footer__newsletter-sub">
              Subscribe to receive exclusive updates, new collection drops, and special offers.
            </p>
            <form onSubmit={handleSubscribe} className="premium-newsletter-form">
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                className="premium-newsletter-input"
                required
                disabled={isPending}
              />
              <button 
                type="submit" 
                className="premium-newsletter-btn"
                disabled={isPending}
              >
                {isPending ? 'Subscribing...' : 'Subscribe'}
              </button>
              {message && (
                <p className={`premium-newsletter-msg ${message.type}`}>
                  {message.text}
                </p>
              )}
            </form>
          </div>

          <div className="premium-footer__trust-badges">
            <div className="premium-trust-badge">
              <div className="premium-trust-icon">🔒</div>
              <span className="premium-trust-text">Secure Payments</span>
            </div>
            <div className="premium-trust-badge">
              <div className="premium-trust-icon">🚀</div>
              <span className="premium-trust-text">Fast Shipping</span>
            </div>
            <div className="premium-trust-badge">
              <div className="premium-trust-icon">♻️</div>
              <span className="premium-trust-text">Easy Returns</span>
            </div>
          </div>
        </div>

        {/* Main Footer Links Row */}
        <div className="premium-footer__main-grid">
          {/* Brand & Mascot */}
          <div className="premium-footer__brand-col">
            <h2 className="premium-footer__logo">Gugu Gaga World</h2>
            <p className="premium-footer__brand-desc">
              Your premium destination for adorable, high-quality penguin companions and collectibles. Bring the magic home today.
            </p>
            <div className="premium-footer__mascot">
              <img 
                src="https://placehold.co/400x400/ffffff/111827?text=Replace+With%5CnReal+Plush+Photo" 
                alt="Gugu Gaga Plush" 
                className="premium-footer__mascot-img"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div className="premium-footer__link-col">
            <h4 className="premium-footer__col-title">Contact Us</h4>
            <ul className="premium-footer__link-list">
              <li className="premium-footer__contact-item">
                <strong>Business Name:</strong><br/>
                Gugu Gaga World
              </li>
              <li className="premium-footer__contact-item">
                <strong>Email Support:</strong><br/>
                <a href="mailto:support@gugugagaworld.com">support@gugugagaworld.com</a>
              </li>
              <li className="premium-footer__contact-item">
                <strong>Contact Number:</strong><br/>
                <a href="tel:+18001234567">+1 (800) 123-4567</a>
              </li>
              <li className="premium-footer__contact-item">
                <strong>Business Address:</strong><br/>
                123 Penguin Way, Arctic City, AC 12345
              </li>
            </ul>
          </div>

          {/* Legal Policies */}
          <div className="premium-footer__link-col">
            <h4 className="premium-footer__col-title">Legal Policies</h4>
            <ul className="premium-footer__link-list">
              <li><a href="/policies/privacy">Privacy Policy</a></li>
              <li><a href="/policies/terms">Terms &amp; Conditions</a></li>
              <li><a href="/policies/refunds">Refund &amp; Return Policy</a></li>
              <li><a href="/policies/shipping">Shipping Policy</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="premium-footer__link-col">
            <h4 className="premium-footer__col-title">Quick Links</h4>
            <ul className="premium-footer__link-list">
              <li><a href="/#hero">Home</a></li>
              <li><a href="/#collection">Shop Collection</a></li>
              <li><a href="/#story">Our Story</a></li>
              <li><a href="/#faq">FAQ</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>

            {/* Social Icons */}
            <div className="premium-footer__socials">
              <h4 className="premium-footer__col-title" style={{ marginTop: '2rem' }}>Follow Us</h4>
              <div className="premium-social-icons">
                <a href="#" aria-label="Instagram">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="#" aria-label="TikTok">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.23-1.13 4.41-2.9 5.81-1.78 1.4-4.13 1.95-6.38 1.55-2.26-.41-4.22-1.84-5.28-3.86-1.06-2.02-1.07-4.47-.03-6.5 1.05-2.03 3-3.48 5.25-3.9 2.12-.39 4.31.06 6.04 1.34V7.54c-1.08-.6-2.35-.87-3.61-.83-1.92.05-3.77.92-5.02 2.37-1.25 1.46-1.78 3.44-1.46 5.37.33 1.93 1.54 3.63 3.25 4.58 1.71.95 3.78 1.12 5.61.46 1.83-.65 3.27-2.09 3.84-3.92.57-1.83.33-3.88-.63-5.54-.97-1.66-2.58-2.8-4.41-3.13-.02-3.17-.01-6.34-.01-9.51z"/></svg>
                </a>
                <a href="#" aria-label="Facebook">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="premium-footer__bottom">
          <p className="premium-footer__copyright">
            © 2026 Gugu Gaga World. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

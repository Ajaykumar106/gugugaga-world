'use client';

import Image from 'next/image';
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
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <h3 className="footer-logo">Gugu Gaga</h3>
            <p className="footer-tagline">
              A magical universe of stories, adventures, and cuddly companions.
            </p>
            <div className="footer-mascot-wrapper">
              <Image
                src="/mascot-placeholder.svg"
                alt="Gugugaga Mascot"
                width={80}
                height={80}
                className="footer-mascot"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-column-title">Helpful Links</h4>
            <ul className="footer-links">
              <li><a href="/#hero">Home</a></li>
              <li><a href="/#collection">Collection</a></li>
              <li><a href="/#story">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-column">
            <h4 className="footer-column-title">Support</h4>
            <ul className="footer-links">
              <li><a href="/#faq">FAQ</a></li>
              <li><a href="/policies/shipping">Shipping Info</a></li>
              <li><a href="/policies/refunds">Return Policy</a></li>
              <li><a href="/policies/privacy">Privacy Policy</a></li>
              <li><a href="/policies/terms">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-column footer-newsletter">
            <h4 className="footer-column-title">Get Gugu Updates & Special Offers</h4>
            <p className="footer-newsletter-text">
              Sign up for email Gugu brand newsletter
            </p>
            
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="newsletter-input-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address..."
                  className="newsletter-input"
                  id="newsletter-email"
                  required
                  disabled={isPending}
                />
                <button 
                  type="submit" 
                  className="newsletter-btn" 
                  id="newsletter-subscribe"
                  disabled={isPending}
                >
                  {isPending ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
              {message && (
                <p className={`newsletter-msg ${message.type}`}>
                  {message.text}
                </p>
              )}
            </form>
            
            <div className="social-icons">
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="TikTok">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.23-1.13 4.41-2.9 5.81-1.78 1.4-4.13 1.95-6.38 1.55-2.26-.41-4.22-1.84-5.28-3.86-1.06-2.02-1.07-4.47-.03-6.5 1.05-2.03 3-3.48 5.25-3.9 2.12-.39 4.31.06 6.04 1.34V7.54c-1.08-.6-2.35-.87-3.61-.83-1.92.05-3.77.92-5.02 2.37-1.25 1.46-1.78 3.44-1.46 5.37.33 1.93 1.54 3.63 3.25 4.58 1.71.95 3.78 1.12 5.61.46 1.83-.65 3.27-2.09 3.84-3.92.57-1.83.33-3.88-.63-5.54-.97-1.66-2.58-2.8-4.41-3.13-.02-3.17-.01-6.34-.01-9.51z"/>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.054 10.054 0 01-3.127 1.195 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-divider" />
          <p className="footer-copyright">
            © {new Date().getFullYear()} Gugu Gaga Co. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

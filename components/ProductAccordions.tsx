'use client';

import { useState } from 'react';
import './ProductAccordions.css';

interface ProductAccordionsProps {
  descriptionHtml: string | null;
  policies?: any;
}

function sanitizeRichHtml(raw: string | null | undefined): string | null {
  if (!raw) return null;
  return raw
    .replace(/Product Image:/gi, '')
    .replace(/<img[^>]*>/gi, '')
    .replace(/<(script|iframe|object|embed|form|meta|link)[\s\S]*?>[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|iframe|object|embed|form|meta|link)[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

export default function ProductAccordions({ descriptionHtml, policies }: ProductAccordionsProps) {
  const [openSection, setOpenSection] = useState<string>('details');

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? '' : section));
  };

  const cleanHtml = sanitizeRichHtml(descriptionHtml);
  const safeShippingHtml = sanitizeRichHtml(policies?.shippingPolicy?.body);
  const safeRefundHtml = sanitizeRichHtml(policies?.refundPolicy?.body);

  return (
    <div className="product-accordions">
      {/* Product Details */}
      <div className={`accordion-item ${openSection === 'details' ? 'open' : ''}`}>
        <button 
          className="accordion-trigger" 
          onClick={() => toggleSection('details')}
          aria-expanded={openSection === 'details'}
        >
          <span>Product Details</span>
          <span className="accordion-icon" />
        </button>
        <div className="accordion-content">
          <div className="accordion-content-inner">
            {cleanHtml ? (
              <div 
                className="accordion-html" 
                dangerouslySetInnerHTML={{ __html: cleanHtml }} 
              />
            ) : (
              <p>Cute and premium quality companion from Gugu Gaga World.</p>
            )}
          </div>
        </div>
      </div>

      {/* Shipping Information from Shopify */}
      {safeShippingHtml && (
        <div className={`accordion-item ${openSection === 'shipping' ? 'open' : ''}`}>
          <button 
            className="accordion-trigger" 
            onClick={() => toggleSection('shipping')}
            aria-expanded={openSection === 'shipping'}
          >
            <span>{policies?.shippingPolicy?.title || 'Shipping Information'}</span>
            <span className="accordion-icon" />
          </button>
          <div className="accordion-content">
            <div className="accordion-content-inner">
              <div 
                className="accordion-html" 
                dangerouslySetInnerHTML={{ __html: safeShippingHtml }} 
              />
            </div>
          </div>
        </div>
      )}

      {/* Refund Policy from Shopify */}
      {safeRefundHtml && (
        <div className={`accordion-item ${openSection === 'refunds' ? 'open' : ''}`}>
          <button 
            className="accordion-trigger" 
            onClick={() => toggleSection('refunds')}
            aria-expanded={openSection === 'refunds'}
          >
            <span>{policies?.refundPolicy?.title || 'Refund Policy'}</span>
            <span className="accordion-icon" />
          </button>
          <div className="accordion-content">
            <div className="accordion-content-inner">
              <div 
                className="accordion-html" 
                dangerouslySetInnerHTML={{ __html: safeRefundHtml }} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

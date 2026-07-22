'use client';

import { useState } from 'react';
import './ProductAccordions.css';

interface ProductAccordionsProps {
  descriptionHtml: string | null;
  policies?: any;
}

export default function ProductAccordions({ descriptionHtml, policies }: ProductAccordionsProps) {
  const [openSection, setOpenSection] = useState<string>('details');

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? '' : section));
  };

  const cleanHtml = descriptionHtml 
    ? descriptionHtml
        .replace(/Product Image:/gi, '')
        .replace(/<img[^>]*>/gi, '')
    : null;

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
      {policies?.shippingPolicy && (
        <div className={`accordion-item ${openSection === 'shipping' ? 'open' : ''}`}>
          <button 
            className="accordion-trigger" 
            onClick={() => toggleSection('shipping')}
            aria-expanded={openSection === 'shipping'}
          >
            <span>{policies.shippingPolicy.title || 'Shipping Information'}</span>
            <span className="accordion-icon" />
          </button>
          <div className="accordion-content">
            <div className="accordion-content-inner">
              <div 
                className="accordion-html" 
                dangerouslySetInnerHTML={{ __html: policies.shippingPolicy.body }} 
              />
            </div>
          </div>
        </div>
      )}

      {/* Refund Policy from Shopify */}
      {policies?.refundPolicy && (
        <div className={`accordion-item ${openSection === 'refunds' ? 'open' : ''}`}>
          <button 
            className="accordion-trigger" 
            onClick={() => toggleSection('refunds')}
            aria-expanded={openSection === 'refunds'}
          >
            <span>{policies.refundPolicy.title || 'Refund Policy'}</span>
            <span className="accordion-icon" />
          </button>
          <div className="accordion-content">
            <div className="accordion-content-inner">
              <div 
                className="accordion-html" 
                dangerouslySetInnerHTML={{ __html: policies.refundPolicy.body }} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

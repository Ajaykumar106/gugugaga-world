'use client';

import { useState } from 'react';
import './ProductAccordions.css';

interface ProductAccordionsProps {
  descriptionHtml: string | null;
}

export default function ProductAccordions({ descriptionHtml }: ProductAccordionsProps) {
  const [openSection, setOpenSection] = useState<string>('details');

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? '' : section));
  };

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
            {descriptionHtml ? (
              <div 
                className="accordion-html" 
                dangerouslySetInnerHTML={{ __html: descriptionHtml }} 
              />
            ) : (
              <p>Cute and premium quality plush companion from Gugugaga World.</p>
            )}
          </div>
        </div>
      </div>

      {/* Size Guide */}
      <div className={`accordion-item ${openSection === 'size' ? 'open' : ''}`}>
        <button 
          className="accordion-trigger" 
          onClick={() => toggleSection('size')}
          aria-expanded={openSection === 'size'}
        >
          <span>Size Guide</span>
          <span className="accordion-icon" />
        </button>
        <div className="accordion-content">
          <div className="accordion-content-inner">
            <p>Our penguin plushies come in standard sizing. Dimensions and specific sizing for apparel will be listed directly in the product details.</p>
          </div>
        </div>
      </div>

      {/* Shipping Information */}
      <div className={`accordion-item ${openSection === 'shipping' ? 'open' : ''}`}>
        <button 
          className="accordion-trigger" 
          onClick={() => toggleSection('shipping')}
          aria-expanded={openSection === 'shipping'}
        >
          <span>Shipping Information</span>
          <span className="accordion-icon" />
        </button>
        <div className="accordion-content">
          <div className="accordion-content-inner">
            <p><strong>FREE WORLDWIDE SHIPPING</strong> on all orders.</p>
            <p style={{ marginTop: '0.5rem' }}>Orders are processed within 1-3 business days. Delivery typically takes 7-15 business days depending on your location. You will receive a tracking number via email once your order ships.</p>
          </div>
        </div>
      </div>

      {/* Care Instructions */}
      <div className={`accordion-item ${openSection === 'care' ? 'open' : ''}`}>
        <button 
          className="accordion-trigger" 
          onClick={() => toggleSection('care')}
          aria-expanded={openSection === 'care'}
        >
          <span>Care Instructions</span>
          <span className="accordion-icon" />
        </button>
        <div className="accordion-content">
          <div className="accordion-content-inner">
            <ul style={{ paddingLeft: '1.2rem', listStyleType: 'disc' }}>
              <li>Spot clean with a damp cloth and mild soap.</li>
              <li>Do not machine wash or dry clean.</li>
              <li>Air dry only.</li>
              <li>Keep away from extreme heat to maintain the magical softness.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

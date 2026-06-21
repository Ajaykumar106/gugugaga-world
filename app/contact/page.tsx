'use client';

import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <ProductNav />
      <main className="policy-page" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh', maxWidth: '800px', margin: '0 auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'var(--gradient-aurora)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textAlign: 'center' }}>Contact Us</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem' }}>We'd love to hear from you! Reach out to the Gugu Gaga team.</p>
        
        <div style={{ display: 'grid', gap: '3rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {/* Contact Info */}
          <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Get in Touch</h3>
            <p style={{ marginBottom: '1.5rem' }}>Have a question about your order, our products, or just want to say hi? Fill out the form or use the contact details below.</p>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Email:</strong><br />
              support@gugugagaworld.com
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Business Hours:</strong><br />
              Monday - Friday: 9am - 5pm EST<br />
              Weekend: Closed
            </div>
          </div>

          {/* Contact Form */}
          <div>
            {submitted ? (
              <div style={{ background: 'rgba(111, 211, 255, 0.1)', border: '1px solid var(--ice-blue)', padding: '2rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                <h3 style={{ color: 'var(--ice-blue)', marginBottom: '1rem' }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Thank you for reaching out. A member of our team will get back to you within 24-48 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  style={{ marginTop: '1.5rem', background: 'transparent', border: '1px solid var(--text-muted)', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: '999px', cursor: 'pointer' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Name</label>
                  <input type="text" id="name" required style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                </div>
                <div>
                  <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Email</label>
                  <input type="email" id="email" required style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                </div>
                <div>
                  <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Message</label>
                  <textarea id="message" required rows={5} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', resize: 'vertical' }}></textarea>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <ProductFooter />
    </>
  );
}

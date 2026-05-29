import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Shipping Policy - Gugugaga World',
};

export default function ShippingPolicy() {
  return (
    <>
      <Navbar />
      <main className="policy-page" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh', maxWidth: '800px', margin: '0 auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem', background: 'var(--gradient-aurora)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Shipping Policy</h1>
        
        <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>
          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Worldwide Shipping</h2>
          <p style={{ marginBottom: '1rem' }}>Gugugaga World is proud to offer worldwide shipping. Our magical companions can reach you no matter where you are!</p>
          
          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Processing Time</h2>
          <p style={{ marginBottom: '1rem' }}>All orders are processed within 1-3 business days. Orders are not shipped or delivered on weekends or holidays.</p>
          <p style={{ marginBottom: '1rem' }}>If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for delivery.</p>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Estimated Delivery Times</h2>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
            <li><strong>North America:</strong> 7-15 business days</li>
            <li><strong>Europe:</strong> 7-12 business days</li>
            <li><strong>Asia & Oceania:</strong> 5-10 business days</li>
            <li><strong>Rest of World:</strong> 10-20 business days</li>
          </ul>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Order Tracking</h2>
          <p style={{ marginBottom: '1rem' }}>You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours.</p>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Customs, Duties and Taxes</h2>
          <p style={{ marginBottom: '1rem' }}>Gugugaga World is not responsible for any customs and taxes applied to your order. All fees imposed during or after shipping are the responsibility of the customer (tariffs, taxes, etc.).</p>
        </div>
      </main>
      <Footer />
    </>
  );
}

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Return & Refund Policy - Gugugaga World',
};

export default function ReturnsPolicy() {
  return (
    <>
      <Navbar />
      <main className="policy-page" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh', maxWidth: '800px', margin: '0 auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem', background: 'var(--gradient-aurora)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Return & Refund Policy</h1>
        
        <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>
          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>30-Day Happiness Guarantee</h2>
          <p style={{ marginBottom: '1rem' }}>We want you to be completely happy with your Gugugaga companions! If you are not entirely satisfied with your purchase, we're here to help. You have 30 calendar days to return an item from the date you received it.</p>
          
          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Eligibility for Returns</h2>
          <p style={{ marginBottom: '1rem' }}>To be eligible for a return, your item must be:</p>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
            <li>Unused and in the same condition that you received it.</li>
            <li>In the original packaging with all tags attached.</li>
            <li>Accompanied by the receipt or proof of purchase.</li>
          </ul>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Refunds</h2>
          <p style={{ marginBottom: '1rem' }}>Once we receive your item, we will inspect it and notify you that we have received your returned item. We will immediately notify you on the status of your refund after inspecting the item.</p>
          <p style={{ marginBottom: '1rem' }}>If your return is approved, we will initiate a refund to your credit card (or original method of payment). You will receive the credit within a certain amount of days, depending on your card issuer's policies.</p>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Damaged or Defective Items</h2>
          <p style={{ marginBottom: '1rem' }}>If you receive a damaged or defective item, please contact us immediately at support@gugugagaworld.com with photos of the product and packaging. We will arrange for a replacement or full refund.</p>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Shipping for Returns</h2>
          <p style={{ marginBottom: '1rem' }}>You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}

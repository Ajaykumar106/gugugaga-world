import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy - Gugugaga World',
};

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main className="policy-page" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh', maxWidth: '800px', margin: '0 auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem', background: 'var(--gradient-aurora)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Privacy Policy</h1>
        
        <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>
          <p style={{ marginBottom: '1rem' }}>Last updated: May 2024</p>
          <p style={{ marginBottom: '1rem' }}>This Privacy Policy describes how Gugugaga World ("we", "us", or "our") collects, uses, and discloses your Personal Information when you visit or make a purchase from our website.</p>
          
          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Collecting Personal Information</h2>
          <p style={{ marginBottom: '1rem' }}>When you visit the Site, we collect certain information about your device, your interaction with the Site, and information necessary to process your purchases. We may also collect additional information if you contact us for customer support.</p>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
            <li><strong>Device information:</strong> web browser version, IP address, time zone, cookie information, what sites or products you view, search terms, and how you interact with the Site.</li>
            <li><strong>Order information:</strong> name, billing address, shipping address, payment information, email address, and phone number.</li>
          </ul>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Using Personal Information</h2>
          <p style={{ marginBottom: '1rem' }}>We use your personal Information to provide our services to you, which includes: offering products for sale, processing payments, shipping and fulfillment of your order, and keeping you up to date on new products, services, and offers.</p>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Sharing Personal Information</h2>
          <p style={{ marginBottom: '1rem' }}>We share your Personal Information with service providers to help us provide our services and fulfill our contracts with you, as described above. For example, we use Shopify to power our online store.</p>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>Your Rights</h2>
          <p style={{ marginBottom: '1rem' }}>If you are a resident of the EEA or California, you have the right to access the Personal Information we hold about you, to port it to a new service, and to ask that your Personal Information be corrected, updated, or erased. If you would like to exercise these rights, please contact us.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}

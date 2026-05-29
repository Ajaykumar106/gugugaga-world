import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Terms of Service - Gugugaga World',
};

export default function TermsOfService() {
  return (
    <>
      <Navbar />
      <main className="policy-page" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh', maxWidth: '800px', margin: '0 auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem', background: 'var(--gradient-aurora)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Terms of Service</h1>
        
        <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>
          <p style={{ marginBottom: '1rem' }}>Last updated: May 2024</p>
          <p style={{ marginBottom: '1rem' }}>Welcome to Gugugaga World. These Terms of Service govern your use of our website and services.</p>
          
          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>1. Agreement to Terms</h2>
          <p style={{ marginBottom: '1rem' }}>By accessing or using our Site, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.</p>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>2. Intellectual Property</h2>
          <p style={{ marginBottom: '1rem' }}>The Service and its original content, features, and functionality are and will remain the exclusive property of Gugugaga World and its licensors. Our mascots, characters, and artwork are protected by copyright, trademark, and other intellectual property laws.</p>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>3. Products and Services</h2>
          <p style={{ marginBottom: '1rem' }}>Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy.</p>
          <p style={{ marginBottom: '1rem' }}>We reserve the right to limit the quantities of any products or services that we offer. All descriptions of products or product pricing are subject to change at anytime without notice, at our sole discretion.</p>

          <h2 style={{ color: 'var(--text-primary)', marginTop: '2rem', marginBottom: '1rem' }}>4. Limitation of Liability</h2>
          <p style={{ marginBottom: '1rem' }}>In no case shall Gugugaga World, our directors, officers, employees, affiliates, agents, contractors, interns, suppliers, service providers or licensors be liable for any injury, loss, claim, or any direct, indirect, incidental, punitive, special, or consequential damages of any kind.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}

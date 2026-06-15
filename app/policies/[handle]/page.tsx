import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getShopPolicies } from '@/lib/shopify';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import './policies.css';

interface PolicyProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata(props: PolicyProps): Promise<Metadata> {
  const { handle } = await props.params;
  const policies = await getShopPolicies();
  
  if (!policies) return { title: 'Policy - Gugugaga World' };

  const policyMap: Record<string, any> = {
    privacy: policies?.privacyPolicy,
    terms: policies?.termsOfService,
    refunds: policies?.refundPolicy,
    shipping: policies?.shippingPolicy,
    legal: policies?.legalNotice,
  };

  const policy = policyMap[handle];

  if (!policy) return { title: 'Policy Not Found - Gugugaga World' };

  return {
    title: `${policy.title} - Gugugaga World`,
  };
}

export default async function PolicyPage(props: PolicyProps) {
  const { handle } = await props.params;
  const policies = await getShopPolicies();

  if (!policies) {
    // We will render a fallback if no policies object at all
  }

  const policyMap: Record<string, any> = {
    privacy: policies?.privacyPolicy,
    terms: policies?.termsOfService,
    refunds: policies?.refundPolicy,
    shipping: policies?.shippingPolicy,
    legal: policies?.legalNotice,
  };

  const policy = policyMap[handle];

  const policyTitle = policy?.title || (handle.charAt(0).toUpperCase() + handle.slice(1) + ' Policy');
  const policyBody = policy?.body || null;

  return (
    <>
      <ProductNav />
      <main className="policy-page">
        <div className="policy-page__inner">
          <h1 className="policy-page__title">{policyTitle}</h1>
          
          {policyBody ? (
            <div 
              className="policy-page__content" 
              dangerouslySetInnerHTML={{ __html: policyBody }} 
            />
          ) : (
            <div className="policy-page__content prose max-w-none text-elegant-charcoal/80">
              {handle === 'privacy' && (
                <>
                  <p>At Gugugaga World, your privacy is our priority. We collect only the essential information needed to process your orders and improve your shopping experience. We never sell your personal data to third parties.</p>
                  <h3>Data Security</h3>
                  <p>All payments are securely processed through Shopify's PCI-compliant checkout. Your payment details are encrypted and never stored on our servers.</p>
                </>
              )}
              {handle === 'terms' && (
                <>
                  <p>Welcome to Gugugaga World. By accessing or using our website, you agree to be bound by these Terms of Service. All products are subject to availability.</p>
                  <h3>Intellectual Property</h3>
                  <p>All content, including images, designs, and text, is the property of Gugugaga World. Unauthorized reproduction is strictly prohibited.</p>
                </>
              )}
              {handle === 'refunds' && (
                <>
                  <p>We want you to love your plushies! We offer a 30-day return policy for unused items in their original packaging.</p>
                  <h3>Process</h3>
                  <p>To initiate a return, please contact our support team with your order number. Refunds will be processed to the original payment method within 5-7 business days after we receive the item.</p>
                </>
              )}
              {handle === 'shipping' && (
                <>
                  <p>We ship worldwide! Standard shipping typically takes 7-14 business days. Expedited options are available at checkout.</p>
                  <h3>Tracking</h3>
                  <p>Once your order ships, you will receive a tracking number via email. Please allow 48 hours for the tracking to update.</p>
                </>
              )}
              {!['privacy', 'terms', 'refunds', 'shipping'].includes(handle) && (
                <p>This policy is currently being updated. Please check back later.</p>
              )}
            </div>
          )}
        </div>
      </main>
      <ProductFooter />
    </>
  );
}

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
            <div className="policy-page__content">
              <p>This policy is currently being updated. Please check back later.</p>
            </div>
          )}
        </div>
      </main>
      <ProductFooter />
    </>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import { getShopPolicies } from "@/lib/shopify";
import ProductNav from "@/components/product/ProductNav";
import ProductFooter from "@/components/product/ProductFooter";

// We map the URL handles to the keys returned by getShopPolicies
const policyMap: Record<string, string> = {
  privacy: "privacyPolicy",
  terms: "termsOfService",
  refunds: "refundPolicy",
  shipping: "shippingPolicy",
};

interface PolicyPageProps {
  params: Promise<{
    handle: string;
  }>;
}

export default async function PolicyPage({ params }: PolicyPageProps) {
  const { handle } = await params;

  // Ensure the handle is one of the supported ones
  if (!policyMap[handle]) {
    notFound();
  }

  const policies = await getShopPolicies();

  const policyKey = policyMap[handle];
  const displayHandle = handle.charAt(0).toUpperCase() + handle.slice(1);
  
  // Provide a professional, detailed text
  // This makes the store look premium and trustworthy like Flipkart/Amazon
  let fallbackBody = `<p>Our ${displayHandle} policy is designed to ensure a seamless, transparent, and trustworthy experience for all our customers at Gugu Gaga World.</p>`;
  
  if (handle === 'privacy') {
    fallbackBody += `
      <h2>1. Information We Collect</h2>
      <p>At Gugu Gaga World, we collect information to provide better services to all our users. We respect your privacy and handle your data with the utmost care. This includes information you provide us directly (such as your name, email, and shipping address during checkout), and information we collect automatically (such as cookies and usage data to improve our website experience).</p>
      <h2>2. How We Use Information</h2>
      <p>We use the information we collect to process your orders, provide customer support, maintain and improve our services, and protect our company and our users. We may also use your email to send you updates about new plushies or exclusive discounts, which you can opt out of at any time.</p>
      <h2>3. Information Sharing & Security</h2>
      <p>We do not sell, rent, or share your personal information with third parties except as necessary to fulfill your order (e.g., sharing your address with our shipping partners like Delhivery or FedEx, or processing payments securely through Razorpay/Shopify Payments). All transactions are secured with 256-bit SSL encryption.</p>
      <h2>4. Your Rights</h2>
      <p>You have the right to access, correct, or delete your personal data at any time. Please contact our support team to exercise these rights.</p>
    `;
  } else if (handle === 'terms') {
    fallbackBody += `
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing and shopping at Gugu Gaga World, you are agreeing to be bound by these Terms and Conditions of Use, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using this site.</p>
      <h2>2. User Account & Security</h2>
      <p>If you create an account on our website, you are responsible for maintaining the security of your account and password. We reserve the right to refuse service, terminate accounts, or cancel orders in our sole discretion if we suspect fraudulent activity.</p>
      <h2>3. Pricing & Modifications</h2>
      <p>Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue a product without notice. We shall not be liable to you or to any third-party for any modification, price change, suspension, or discontinuance of the service.</p>
      <h2>4. Governing Law</h2>
      <p>These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
    `;
  } else if (handle === 'refunds') {
    fallbackBody += `
      <h2>1. 100% Satisfaction Guarantee</h2>
      <p>We want you to love your Gugu Gaga companions! Our return policy lasts 30 days from the date of delivery. If you are not completely satisfied with your purchase, you may return it within 30 days for a full refund or exchange.</p>
      <h2>2. Eligibility for Returns</h2>
      <p>To be eligible for a return, your item must be unused, in the same condition that you received it, and in its original premium packaging. Items that show signs of use, wear and tear, or damage caused by the customer are not eligible for refunds.</p>
      <h2>3. Refund Process</h2>
      <p>Once your return is received and inspected at our warehouse, we will send you an email to notify you. If approved, your refund will be processed immediately, and a credit will automatically be applied to your original method of payment (Credit Card, UPI, Razorpay) within 5-7 business days.</p>
      <h2>4. Defective or Damaged Items</h2>
      <p>If you received a defective or damaged item, please contact us within 48 hours of delivery with photo evidence. We will immediately ship a replacement at no extra cost to you.</p>
    `;
  } else if (handle === 'shipping') {
    fallbackBody += `
      <h2>1. Free Worldwide Shipping</h2>
      <p>We are proud to offer Free Standard Shipping globally on all orders! No minimum purchase required.</p>
      <h2>2. Processing & Dispatch Times</h2>
      <p>All orders are processed and dispatched within 24-48 hours. Orders are not shipped on Sundays or national holidays. You will receive a tracking number via email as soon as your package ships.</p>
      <h2>3. Estimated Delivery Times</h2>
      <ul>
        <li><strong>Domestic (India):</strong> 3-5 business days via premium couriers.</li>
        <li><strong>International:</strong> 7-14 business days depending on customs clearance.</li>
      </ul>
      <h2>4. Customs, Duties and Taxes</h2>
      <p>Gugu Gaga World is not responsible for any customs and taxes applied to your order. All fees imposed during or after shipping are the responsibility of the customer (tariffs, taxes, etc.).</p>
    `;
  }

  // Force override policy to use our extensive fallback
  const policy = {
    title: `${displayHandle} Policy`,
    body: fallbackBody
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-800">
      <ProductNav />

      {/* Hero Banner */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-elegant-charcoal overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-40">
          <img src="/images/penguin_lifestyle_hero.png" alt="Policy Header" className="w-full h-full object-cover grayscale blur-sm" />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-digital-lavender font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 block">
            Gugu Gaga Official
          </span>
          <h1 className="text-5xl md:text-7xl font-display-lg font-black text-white uppercase tracking-wider drop-shadow-xl">
            {policy.title}
          </h1>
        </div>
      </div>

      <main className="flex-grow max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <article className="prose prose-lg md:prose-xl prose-stone max-w-none">
          <div
            className="policy-content space-y-8 text-elegant-charcoal leading-relaxed 
              [&>h1]:text-3xl [&>h1]:font-display-lg [&>h1]:text-elegant-charcoal [&>h1]:mt-12 [&>h1]:mb-6 [&>h1]:uppercase [&>h1]:tracking-wide
              [&>h2]:text-2xl [&>h2]:font-display-lg [&>h2]:text-[#00A896] [&>h2]:mt-12 [&>h2]:mb-4 [&>h2]:uppercase [&>h2]:border-b [&>h2]:border-gray-100 [&>h2]:pb-4
              [&>h3]:text-xl [&>h3]:font-display-lg [&>h3]:text-elegant-charcoal [&>h3]:mt-8 [&>h3]:mb-3 [&>h3]:uppercase
              [&>p]:mb-6 [&>p]:leading-[1.8] [&>p:first-of-type]:text-xl [&>p:first-of-type]:font-medium [&>p:first-of-type]:text-gray-500
              [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-3 [&>ul>li]:leading-relaxed
              [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol>li]:mb-3 [&>ol>li]:leading-relaxed
              [&>a]:text-[#00A896] [&>a]:underline hover:[&>a]:text-elegant-charcoal [&>a]:transition-colors
              [&>strong]:text-elegant-charcoal [&>strong]:font-bold"
            dangerouslySetInnerHTML={{ __html: policy.body }}
          />
        </article>
      </main>

      <ProductFooter />
    </div>
  );
}

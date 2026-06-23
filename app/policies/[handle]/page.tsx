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
  let policy = policies ? (policies as any)[policyKey] : null;

  if (!policy) {
    const displayHandle = handle.charAt(0).toUpperCase() + handle.slice(1);
    
    // Provide a professional fallback text if not configured in Shopify
    let fallbackBody = `<p>Our ${displayHandle} policy is designed to ensure a seamless and transparent experience for all our customers.</p>`;
    
    if (handle === 'privacy') {
      fallbackBody += `
        <h2>1. Information We Collect</h2>
        <p>We collect information to provide better services to all our users. We respect your privacy and handle your data with care.</p>
        <h2>2. How We Use Information</h2>
        <p>We use the information we collect to provide, maintain, and improve our services, to develop new ones, and to protect our company and our users.</p>
        <h2>3. Information Sharing</h2>
        <p>We do not share your personal information with companies, organizations, or individuals outside of our company except in the following cases: With your consent, for legal reasons, or with domain administrators.</p>
      `;
    } else if (handle === 'terms') {
      fallbackBody += `
        <h2>1. Terms</h2>
        <p>By accessing this website, you are agreeing to be bound by these Terms and Conditions of Use, applicable laws and regulations and their compliance.</p>
        <h2>2. Use License</h2>
        <p>Permission is granted to temporarily download one copy of the materials on this site for personal, non-commercial transitory viewing only.</p>
        <h2>3. Disclaimer</h2>
        <p>The materials on our website are provided "as is". We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties.</p>
      `;
    } else if (handle === 'refunds') {
      fallbackBody += `
        <h2>1. Returns</h2>
        <p>Our policy lasts 30 days. If 30 days have gone by since your purchase, unfortunately, we can’t offer you a refund or exchange. To be eligible for a return, your item must be unused and in the same condition that you received it.</p>
        <h2>2. Refunds</h2>
        <p>Once your return is received and inspected, we will send you an email to notify you that we have received your returned item. We will also notify you of the approval or rejection of your refund.</p>
      `;
    } else if (handle === 'shipping') {
      fallbackBody += `
        <h2>1. Shipping Times</h2>
        <p>All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays.</p>
        <h2>2. Shipping Rates</h2>
        <p>Shipping charges for your order will be calculated and displayed at checkout.</p>
        <h2>3. International Shipping</h2>
        <p>We currently do not ship outside the country.</p>
      `;
    }

    // Assign fallback to policy
    policy = {
      title: `${displayHandle} Policy`,
      body: fallbackBody
    };
  }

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

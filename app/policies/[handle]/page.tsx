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
  const policy = policies ? (policies as any)[policyKey] : null;

  if (!policy) {
    const displayHandle = handle.charAt(0).toUpperCase() + handle.slice(1);
    
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-800">
        <ProductNav />

        <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex items-center justify-center">
          <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8 md:p-16 text-center max-w-2xl w-full">
            <div className="w-16 h-16 bg-stone-50 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-stone-100">
              <svg className="w-8 h-8 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-medium tracking-tight text-stone-900 mb-4">
              Policy Updating
            </h1>
            <p className="text-lg text-stone-500 mb-8 leading-relaxed">
              Our legal team is currently finalizing our {displayHandle} Policy to ensure the highest standards of transparency and trust. It will be published here shortly.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-sm font-medium rounded-full text-white bg-stone-900 hover:bg-stone-800 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Contact Support
            </Link>
          </div>
        </main>

        <ProductFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-800">
      <ProductNav />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <article className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8 md:p-16">
          <header className="mb-12 border-b border-stone-200 pb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-medium tracking-tight text-stone-900 mb-4">
              {policy.title}
            </h1>
            <p className="text-stone-500 uppercase tracking-widest text-sm">
              Gugu Gaga World Policies
            </p>
          </header>

          <div
            className="policy-content space-y-6 text-stone-700 leading-relaxed 
              [&>h1]:text-3xl [&>h1]:font-serif [&>h1]:text-stone-900 [&>h1]:mt-10 [&>h1]:mb-4
              [&>h2]:text-2xl [&>h2]:font-serif [&>h2]:text-stone-900 [&>h2]:mt-10 [&>h2]:mb-4
              [&>h3]:text-xl [&>h3]:font-serif [&>h3]:text-stone-900 [&>h3]:mt-8 [&>h3]:mb-3
              [&>p]:mb-4 [&>p]:leading-relaxed
              [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-4 [&>ul>li]:mb-2
              [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-4 [&>ol>li]:mb-2
              [&>a]:text-blue-600 [&>a]:underline hover:[&>a]:text-blue-800
              [&>strong]:text-stone-900 [&>strong]:font-semibold"
            dangerouslySetInnerHTML={{ __html: policy.body }}
          />
        </article>
      </main>

      <ProductFooter />
    </div>
  );
}

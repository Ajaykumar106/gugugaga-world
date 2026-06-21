import { notFound } from "next/navigation";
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

export default async function PolicyPage(props: PolicyPageProps) {
  const params = await props.params;
  
  // Ensure the handle is one of the supported ones
  if (!policyMap[params.handle]) {
    notFound();
  }

  const policies = await getShopPolicies();
  if (!policies) {
    notFound();
  }

  const policyKey = policyMap[params.handle];
  const policy = (policies as any)[policyKey];

  if (!policy) {
    notFound();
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
              Gugugaga World Policies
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

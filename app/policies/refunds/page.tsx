import Link from 'next/link';

export default function RefundsPolicyPage() {
  return (
    <div className="bg-white min-h-screen py-16 px-4 md:px-margin-desktop">
      <div className="max-w-3xl mx-auto prose prose-blue">
        <Link href="/" className="text-sm font-bold text-blue-500 mb-8 inline-block hover:underline">
          &larr; Back to Home
        </Link>
        <h1 className="text-3xl font-black mb-8 uppercase">Refund & Return Policy</h1>
        <p className="text-gray-600 mb-6">
          We want you to be completely satisfied with your purchase. We offer a <strong>30-day return policy</strong> for eligible items under specific conditions outlined below.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Damaged or Incorrect Items</h2>
        <p className="text-gray-600 mb-4">
          Returns and replacements are accepted strictly for items that arrive damaged, defective, or incorrect. If your item arrives damaged or incorrect, please notify us within 30 days of receiving your package.
        </p>
        <p className="text-gray-600 mb-4">
          <strong>Photo Proof Required:</strong> To initiate a claim for a damaged or wrong item, clear photo or video proof showing the defect/damage alongside the shipping packaging label is required.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">No Buyer's Remorse Returns</h2>
        <p className="text-gray-600 mb-4">
          Please note that we do not accept returns, refunds, or exchanges due to buyer's remorse, change of mind, or accidental orders. Please review your order details carefully before completing your purchase.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">How to Initiate a Return</h2>
        <p className="text-gray-600 mb-4">
          To request a return or replacement for a damaged or incorrect item, please contact our customer support team with your order number and photo proof. Once verified, we will process a replacement or refund to your original payment method.
        </p>
      </div>
    </div>
  );
}

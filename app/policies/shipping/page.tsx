import Link from 'next/link';

export default function ShippingPolicyPage() {
  return (
    <div className="bg-white min-h-screen py-16 px-4 md:px-margin-desktop">
      <div className="max-w-3xl mx-auto prose prose-blue">
        <Link href="/" className="text-sm font-bold text-blue-500 mb-8 inline-block hover:underline">
          &larr; Back to Home
        </Link>
        <h1 className="text-3xl font-black mb-8 uppercase">Shipping Policy</h1>
        <p className="text-gray-600 mb-6">
          Thank you for shopping with us! Please read our shipping details carefully to understand processing times, delivery schedules, and tracking information.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Processing Time</h2>
        <p className="text-gray-600 mb-4">
          All orders are processed within <strong>1 to 3 business days</strong> (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Shipping Estimates</h2>
        <p className="text-gray-600 mb-4">
          Standard shipping delivery typically takes between <strong>7 to 15 business days</strong> from the dispatch date, depending on your location and regional postal services.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Order Tracking</h2>
        <p className="text-gray-600 mb-4">
          Once your order has shipped, a tracking number will be provided via email. You can use this tracking number to follow your shipment's journey online. Please allow up to 48 hours for tracking information to become active.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Delays & Inquiries</h2>
        <p className="text-gray-600 mb-4">
          While we do our best to ensure timely delivery, unexpected shipping carrier delays may occasionally occur. If you have not received your shipment within 20 business days of receiving your tracking link, please contact our support team.
        </p>
      </div>
    </div>
  );
}

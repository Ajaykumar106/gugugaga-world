import Link from 'next/link';

export default function TermsOfServicePage() {
  return (
    <div className="bg-white min-h-screen py-16 px-4 md:px-margin-desktop">
      <div className="max-w-3xl mx-auto prose prose-blue">
        <Link href="/" className="text-sm font-bold text-blue-500 mb-8 inline-block hover:underline">
          &larr; Back to Home
        </Link>
        <h1 className="text-3xl font-black mb-8 uppercase">Terms of Service</h1>
        <p className="text-gray-600 mb-6">
          Welcome to our store. By accessing or purchasing from our website, you agree to be bound by the following Terms of Service.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">1. Store Usage</h2>
        <p className="text-gray-600 mb-4">
          By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence. You may not use our products for any illegal or unauthorized purpose.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">2. Products and Pricing</h2>
        <p className="text-gray-600 mb-4">
          Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue any product or service without prior notice. We make every effort to display product colors and images as accurately as possible.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">3. Orders & Billing Information</h2>
        <p className="text-gray-600 mb-4">
          We reserve the right to refuse any order you place with us. You agree to provide current, complete, and accurate purchase and account information for all purchases made at our store.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">4. Limitation of Liability</h2>
        <p className="text-gray-600 mb-4">
          In no case shall our business, directors, officers, or employees be liable for any injury, loss, claim, or any direct, indirect, incidental, punitive, special, or consequential damages of any kind arising from your use of any of the service or products purchased.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">5. Governing Law</h2>
        <p className="text-gray-600 mb-4">
          These Terms of Service and any separate agreements shall be governed by and construed in accordance with applicable state and federal laws.
        </p>
      </div>
    </div>
  );
}

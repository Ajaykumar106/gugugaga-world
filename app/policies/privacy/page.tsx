import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen py-16 px-4 md:px-margin-desktop">
      <div className="max-w-3xl mx-auto prose prose-blue">
        <Link href="/" className="text-sm font-bold text-blue-500 mb-8 inline-block hover:underline">
          &larr; Back to Home
        </Link>
        <h1 className="text-3xl font-black mb-8 uppercase">Privacy Policy</h1>
        <p className="text-gray-600 mb-6">
          This Privacy Policy describes how your personal information is collected, used, and shared when you visit or make a purchase from our store.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Personal Information We Collect</h2>
        <p className="text-gray-600 mb-4">
          When you visit the site, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and cookies. When you make a purchase, we collect information such as your name, billing address, shipping address, payment details, email address, and phone number.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">How We Use Your Personal Information</h2>
        <p className="text-gray-600 mb-4">
          We use the order information we collect to fulfill any orders placed through the site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations). Additionally, we use this information to communicate with you and screen orders for potential risk or fraud.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Sharing Your Information</h2>
        <p className="text-gray-600 mb-4">
          We share your Personal Information with third parties to help us use your Personal Information, such as payment processors and shipping partners necessary to complete your transactions.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Your Rights</h2>
        <p className="text-gray-600 mb-4">
          You have the right to access personal information we hold about you and to ask that your personal information be corrected, updated, or deleted. If you would like to exercise this right, please contact us.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Contact Us</h2>
        <p className="text-gray-600 mb-4">
          For more information about our privacy practices, or if you have questions, please contact our support team.
        </p>
      </div>
    </div>
  );
}

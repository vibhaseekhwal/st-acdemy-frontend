// src/pages/PrivacyPolicy.jsx
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B1C2D] mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-gray-600">
            Last updated: January 27, 2026
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
        >
          <p className="mb-6">
            At ST Academy ("we", "us", or "our"), we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
          </p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">1. Information We Collect</h2>
          <p>We may collect the following types of information:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li><strong>Personal Information:</strong> Name, email address, phone number, age, city, education details, etc., provided during registration or application.</li>
            <li><strong>Payment Information:</strong> Transaction details (handled securely by third-party payment gateways — we do not store full card details).</li>
            <li><strong>Usage Data:</strong> IP address, browser type, pages visited, time spent, etc.</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">2. How We Use Your Information</h2>
          <p>We use the collected information to:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Provide, maintain, and improve our services</li>
            <li>Process applications, exams, interviews, and placements</li>
            <li>Communicate with you (updates, results, important notices)</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">3. Sharing of Information</h2>
          <p>We do not sell your personal information. We may share it with:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Trusted service providers (payment gateways, cloud hosting, analytics)</li>
            <li>Legal authorities when required by law</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">4. Data Security</h2>
          <p>We implement reasonable security measures to protect your data. However, no method of transmission over the internet is 100% secure.</p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Access, correct, or delete your personal information</li>
            <li>Withdraw consent where applicable</li>
            <li>Contact us at support@stacademy.com for any privacy-related queries</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">6. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last updated" date.</p>

          <p className="mt-10 text-gray-600">
            By using our services, you agree to this Privacy Policy. If you do not agree, please do not use our website or services.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
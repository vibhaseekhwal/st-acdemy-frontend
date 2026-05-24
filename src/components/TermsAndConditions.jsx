// src/pages/TermsAndConditions.jsx
import { motion } from "framer-motion";

export default function TermsAndConditions() {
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
            Terms & Conditions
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
            Please read these Terms and Conditions ("Terms", "Terms and Conditions") carefully before using the ST Academy website and services.
          </p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">1. Acceptance of Terms</h2>
          <p>By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part, you must not use our services.</p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">2. Eligibility</h2>
          <p>You must be at least 18 years old or have parental/guardian consent to use our services.</p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">3. User Accounts & Conduct</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>You are responsible for maintaining the confidentiality of your account</li>
            <li>Prohibited activities include cheating in exams, sharing login credentials, abusive behavior, etc.</li>
            <li>We reserve the right to suspend or terminate accounts for violations</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">4. Intellectual Property</h2>
          <p>All content, materials, videos, questions, and resources provided by ST Academy are our property. You may not copy, distribute, or reproduce without permission.</p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">5. Fees & Payments</h2>
          <p>Fees are non-refundable except as specified in our Refund Policy. All payments are processed securely via third-party gateways.</p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">6. Limitation of Liability</h2>
          <p>ST Academy shall not be liable for any indirect, incidental, or consequential damages arising from use of our services.</p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">7. Governing Law</h2>
          <p>These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Greater Noida, Uttar Pradesh.</p>

          <p className="mt-10 text-gray-600">
            If you have any questions about these Terms, contact us at support@stacademy.com.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
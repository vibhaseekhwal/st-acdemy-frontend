// src/pages/RefundPolicy.jsx
import { motion } from "framer-motion";

export default function RefundPolicy() {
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
            Refund Policy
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
            ST Academy has a strict refund policy to ensure fairness and transparency.
          </p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">1. General Policy</h2>
          <p>All fees paid for programs, batches, exams, or services are non-refundable except in the specific cases mentioned below.</p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">2. Refund Eligibility</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Full refund (minus payment gateway charges) if requested within <strong>7 days</strong> of payment AND before batch commencement.</li>
            <li>No refund after batch has started or after 7 days from payment date.</li>
            <li>No refund for entrance exam fees, application fees, or one-time registration fees.</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">3. How to Request a Refund</h2>
          <p>
            Send an email to <strong>support@stacademy.com</strong> with:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Full name</li>
            <li>Registered email/phone</li>
            <li>Transaction ID / Payment reference</li>
            <li>Reason for refund request</li>
          </ul>
          <p>Refunds (if approved) will be processed within 10–15 working days to the original payment method.</p>

          <h2 className="text-2xl font-bold text-[#0B1C2D] mt-10 mb-4">4. Exceptions</h2>
          <p>
            In case of technical issues on our end that prevent participation (and are not resolved within reasonable time), we may offer credit or full refund at our discretion.
          </p>

          <p className="mt-10 text-gray-600">
            For any refund-related questions, feel free to reach out to our support team.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
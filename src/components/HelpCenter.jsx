// src/pages/HelpCenter.jsx
import { motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";

export default function HelpCenter() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How do I apply for a program?",
      answer:
        "Click on the 'Apply Now' button on the homepage or any program page. Fill out the application form with your details and submit. You'll receive a confirmation email shortly.",
    },
    {
      question: "What is the entrance exam process?",
      answer:
        "After application approval, you'll receive an email with exam instructions. The exam is online, timed, and consists of multiple-choice questions related to basic aptitude and sales knowledge.",
    },
    {
      question: "How can I check my application status?",
      answer:
        "Log in to your dashboard → Go to 'My Applications' section. You can see real-time status: Applied → Exam → Interview → Selected/Rejected.",
    },
    {
      question: "When will I get my interview schedule?",
      answer:
        "If you clear the exam, interview slots are usually shared within 7–10 days via email and dashboard notification.",
    },
    {
      question: "What happens after I get selected?",
      answer:
        "Congratulations! You'll receive an offer letter, payment instructions (if applicable), and batch joining details. Training starts on the scheduled date.",
    },
    {
      question: "How do I reset my password?",
      answer:
        "On the login page, click 'Forgot Password'. Enter your registered email and follow the instructions sent to your inbox.",
    },
    {
      question: "Is there any fee for application or exam?",
      answer:
        "Application and entrance exam are completely free. Fees are only applicable after selection, for program enrollment.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
            Help Center
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions or reach out to us if you need more help.
          </p>
        </motion.div>

        {/* Search Bar (optional future enhancement) */}
        <div className="relative max-w-2xl mx-auto mb-12">
          <input
            type="text"
            placeholder="Search for help..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0B1C2D]/30 shadow-sm"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition"
              >
                <span className="font-medium text-[#0B1C2D] text-lg">{faq.question}</span>
                <ChevronDown
                  className={`text-gray-500 transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                  size={20}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-700 border-t">
                  <p>{faq.answer}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#0B1C2D] text-white px-8 py-4 rounded-full font-medium hover:bg-[#0f2a44] transition"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
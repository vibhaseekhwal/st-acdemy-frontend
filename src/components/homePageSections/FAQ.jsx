import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import faq from "../../assets/images/faq.svg";

const faqs = [
  {
    q: "Is ST Academy really free?",
    a: "Yes. The training is completely free. We only take a refundable ₹1000 security deposit to ensure seriousness, which is refunded after 3 months of active participation.",
  },
  {
    q: "Who can apply for ST Academy?",
    a: "Any student or fresher who is serious about building a career in sales can apply. No prior sales experience is required.",
  },
  {
    q: "How does the placement process work?",
    a: "After successful completion of training, candidates are placed with Startup Times or our partner startups based on performance and availability.",
  },
  {
    q: "What kind of training will I receive?",
    a: "You will receive hands-on sales training including communication skills, lead handling, objection handling, CRM usage, and real-world sales execution.",
  },
  {
    q: "Is placement guaranteed?",
    a: "We provide placement assistance and real opportunities. Final placement depends on performance, attendance, and interview results.",
  },
  {
    q: "What if I cannot continue the program?",
    a: "If you exit early without a valid reason, the refundable security may not be returned. This helps maintain seriousness in the batch.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* COMPACT HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-[#0B1C2D]/10 text-[#0B1C2D] text-sm font-bold uppercase tracking-wider mb-4">
            FAQs
          </span>

          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            Got Questions?
            <span className="block text-[#0B1C2D] mt-2">We've Got Answers</span>
          </h2>
        </motion.div>

        {/* COMPACT LAYOUT - IMAGE + FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 md:gap-16 items-center">

          
          {/* LEFT - SMALLER IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={faq}
              alt="FAQ Illustration"
              className="w-full max-w-sm md:max-w-md drop-shadow-xl"
            />
          </motion.div>

          {/* RIGHT - COMPACT ACCORDION */}
          <div className="space-y-4">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div
                    className={`bg-white rounded-2xl shadow-lg border transition-all duration-400 overflow-hidden
                      ${isOpen ? "border-[#0B1C2D] shadow-xl shadow-[#0B1C2D]/10" : "border-gray-200"}
                    `}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-[#0B1C2D]/5 transition-colors duration-300"
                    >
                      <h3 className={`text-lg md:text-xl font-bold pr-4 transition-colors
                        ${isOpen ? "text-[#0B1C2D]" : "text-gray-900"}
                      `}>
                        {item.q}
                      </h3>

                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className={`w-6 h-6 transition-colors
                          ${isOpen ? "text-[#0B1C2D]" : "text-gray-500"}
                        `} />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                        >
                          <div className="px-6 pb-6 pt-2">
                            <p className="text-base text-gray-700 leading-relaxed">
                              {item.a}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* COMPACT BOTTOM LINE */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-700 text-lg">
            Still unsure?{" "}
            <span className="font-bold text-[#0B1C2D]">
              Apply now – it's completely risk-free!
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
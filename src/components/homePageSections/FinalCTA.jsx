import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import applyNow1 from "../../assets/images/applyNow1.png";


export default function FinalCTA() {
  return (
    <section className="relative bg-gradient-to-b from-white to-blue-100 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              Ready to Start Your <br />
              <span className="text-[#0B1C2D]">Sales Career?</span>
            </h2>

            <p className="mt-5 text-lg text-gray-700 max-w-xl">
              Join ST Academy today and get real-world sales training,
              hands-on experience, and placement opportunities —
              all without upfront fees.
            </p>

            {/* CTA BUTTON */}
            <div className="mt-10">
              <Link
                to="/apply"
                className="inline-flex items-center gap-3 bg-[#0B1C2D] text-white px-10 py-5 rounded-full font-bold text-lg transition hover:scale-105 hover:bg-blue-900 shadow-xl"
              >
                Apply Now
                <ArrowRight size={22} />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={applyNow1}
              alt="Apply Now"
              className="w-full max-w-sm md:max-w-md drop-shadow-2xl"
            />
          </motion.div>
        </div>

        {/* SOFT BOTTOM LINE */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-700 text-base">
            Limited seats · Batch starting soon ·{" "}
            <span className="font-semibold text-[#0B1C2D]">
              No upfront fees
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

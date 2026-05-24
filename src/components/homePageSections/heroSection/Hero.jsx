import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import HeroOrbit from "./HeroOrbit";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-14 items-start">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* BADGE */}
          <div className="inline-flex items-center gap-2 bg-blue-400/10 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <CheckCircle size={16} />
            Batch 1 Starting 19 Jan
          </div>

          {/* HEADING */}
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">
            Learn Sales. <br />
            Get Experience. <br />
            <span className="text-[#0B1C2D]">Get Placed.</span>
          </h1>

          {/* SUBTEXT */}
          <p className="mt-6 text-gray-600 text-lg max-w-xl">
            Free <b>3-Month Sales Training</b> with real execution,
            mentorship and placement support.
          </p>

          {/* CTA BUTTONS (SAME STYLE, DIFF COLOR) */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            {/* PRIMARY */}
            <Link
              to="/apply"
              className="inline-flex items-center justify-center gap-2 bg-[#0B1C2D] text-white px-8 py-2 rounded-full font-bold transition hover:scale-105 hover:bg-blue-900"
            >
              Apply Now <ArrowRight size={18} />
            </Link>

            {/* SECONDARY */}
            <Link
              to="/exam-instructions"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#0B1C2D] text-[#0B1C2D] px-8 py-2 rounded-full font-bold transition hover:bg-[#0B1C2D] hover:text-white"
            >
              Take Entrance Exam
            </Link>
          </div>
        </motion.div>

        {/* RIGHT ANIMATION + BRIDGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex md:mt-0 mt-10 flex-col items-center gap-6"
        >
          {/* ORBIT ANIMATION */}
          <HeroOrbit />

          {/* PLACED BRIDGE / BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white mt-15 shadow-xl rounded-full px-6 py-3 flex items-center gap-3 border border-blue-200"
          >
            <span className="text-xl"><Rocket /></span>
            <p className="text-sm font-semibold text-[#0B1C2D]">
              100+ Students Placed
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

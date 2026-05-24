import { motion } from "framer-motion";
import {
  CheckCircle2,
  Zap,
  Shield,
  Handshake,
} from "lucide-react";

const features = [
  {
    title: "100% Free Training",
    desc: "No tuition fees. Zero financial burden while you master real sales.",
    icon: CheckCircle2,
  },
  {
    title: "Live Deal Closing Experience",
    desc: "Work on actual clients, real targets, and close deals from day one.",
    icon: Zap,
  },
  {
    title: "Only ₹1000 Refundable Deposit",
    desc: "Small security amount — fully returned after sincere 3-month effort.",
    icon: Shield,
  },
  {
    title: "Guaranteed Placement Support",
    desc: "Direct roles at Startup Times + 50+ partner startups across India.",
    icon: Handshake,
  },
];

export default function WhySTAcademy() {
  return (
    <section id="why-join" className="bg-gradient-to-b from-blue-200 to-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black text-[#0B1C2D]">
            Why Join ST Academy?
          </h2>
          <p className="mt-5 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Real training, real experience, real opportunities — no fluff.
          </p>
        </motion.div>

        {/* 2-COLUMN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.7 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, boxShadow: "0 20px 30px rgba(11,28,45,0.15)" }}
                className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border border-gray-200 hover:border-[#0B1C2D]/30 transition-all duration-300 flex flex-col items-center text-center"
              >
                {/* ICON */}
                <div className="w-20 h-20 rounded-full bg-[#0B1C2D] flex items-center justify-center mb-6 shadow-md">
                  <Icon className="w-10 h-10 text-white" />
                </div>

                {/* TITLE */}
                <h3 className="text-2xl md:text-3xl font-bold text-[#0B1C2D] mb-4">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* TRUST LINE */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-20 text-center"
        >
          <p className="text-gray-600 text-lg">
            An initiative by{" "}
            <span className="font-semibold text-[#0B1C2D]">Startup Times</span>
            <span className="mx-3 text-gray-400">•</span>
            Built for serious learners
          </p>
        </motion.div>
      </div>
    </section>
  );
}
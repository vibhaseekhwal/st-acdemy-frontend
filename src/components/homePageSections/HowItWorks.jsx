import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FileText,
  ClipboardCheck,
  Users,
  GraduationCap,
  Briefcase,
  ArrowRight,
} from "lucide-react";

const steps = [
  { title: "Apply", desc: "Fill a short application to join ST Academy.", icon: FileText },
  { title: "Entrance Exam", desc: "Appear for a basic aptitude & communication test.", icon: ClipboardCheck },
  { title: "Interview", desc: "Short interview to check seriousness & mindset.", icon: Users },
  { title: "Training", desc: "3 months of real sales training & execution.", icon: GraduationCap },
  { title: "Placement", desc: "Get placed with startups & partner companies.", icon: Briefcase },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section id="how-it-works" className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6" ref={ref}>

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-15"
        >
          <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-black via-[#0B1C2D] to-indigo-800 bg-clip-text text-transparent leading-tight">
            How It Works
          </h2>
          <p className="mt-5 text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto font-medium">
            A proven 5-step journey designed to transform you into a top-tier sales professional
          </p>
        </motion.div>

        {/* DESKTOP TIMELINE */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="hidden lg:grid lg:grid-cols-5 gap-4 relative items-center"
        >
 

          {steps.map((step, index) => {
            const Icon = step.icon;
            const stepNumber = index + 1;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -16 }}
                className="flex flex-col items-center text-center group relative z-10"
              >
                {/* CLEAN CIRCLE - NO ROTATE */}
                <div className="relative mb-12">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center shadow-2xl ring-8 ring-indigo-400/30 group-hover:ring-indigo-500/50 group-hover:shadow-indigo-500/60 transition-all duration-500 overflow-hidden">
                    <Icon className="w-20 h-20 text-white/20 absolute inset-0 m-auto" />
                    <span className="text-5xl font-black text-white drop-shadow-2xl">
                      {stepNumber}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-700 transition-colors">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-600 max-w-[240px] leading-relaxed">
                  {step.desc}
                </p>

                {/* CLEAN ARROW BETWEEN STEPS */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 1.2 + index * 0.3, duration: 0.6 }}
                    className="absolute -right-10 top-16 z-20"
                  >
                    <ArrowRight className="w-10 h-10 text-indigo-500" />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* MOBILE TIMELINE */}
        <div className="lg:hidden space-y-20">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const stepNumber = index + 1;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative flex gap-8"
              >
                {/* VERTICAL LINE - EXACT CENTER FROM CIRCLE */}
                {index < steps.length - 1 && (
                  <div 
                    className="absolute left-14 top-32 w-0.5 h-32 bg-gradient-to-b from-indigo-400 to-purple-400 opacity-70 z-0"
                  />
                )}

                {/* CIRCLE */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center shadow-2xl ring-8 ring-indigo-400/30 overflow-hidden">
                    <Icon className="w-16 h-16 text-white/20 absolute  m-auto" />
                    <span className="text-4xl font-black text-white drop-shadow-lg">
                      {stepNumber}
                    </span>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="flex-1 pt-6 pb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
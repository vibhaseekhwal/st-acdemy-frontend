import { motion } from "framer-motion";
import { BookOpen, Target, Briefcase } from "lucide-react";

const timeline = [
  {
    month: "Month 1",
    title: "Learn",
    icon: BookOpen,
    points: [
      "Sales fundamentals & mindset training",
      "Communication & objection handling",
      "Product understanding & pitch building",
      "Daily practice + mentor feedback",
    ],
  },
  {
    month: "Month 2",
    title: "Execute",
    icon: Target,
    points: [
      "Work on real leads & live campaigns",
      "Customer calling & follow-ups",
      "CRM usage & performance tracking",
      "Daily targets & execution reviews",
    ],
  },
  {
    month: "Month 3",
    title: "Close & Place",
    icon: Briefcase,
    points: [
      "Advanced closing strategies",
      "Handling real sales pressure",
      "Interview & placement preparation",
      "Placement with Startup Times or partners",
    ],
  },
];

export default function ProgramTimeline() {
  return (
    <section
      id="program-timeline"
      className="relative py-28 md:py-36 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* DARK ELEGANT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B1C2D]/95 via-[#0B1C2D]/90 to-[#0B1C2D]/95" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 text-white">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="text-center mb-20 md:mb-28"
        >
          <h2 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-blue-300 via-cyan-300 to-blue-200 bg-clip-text text-transparent leading-tight">
            Program Timeline
          </h2>
          <p className="mt-6 text-xl md:text-2xl text-blue-200 max-w-4xl mx-auto font-medium">
            A structured 3-month journey to transform you into a high-performing sales professional
          </p>
        </motion.div>

        {/* TIMELINE CARDS WITH EQUAL HEIGHT */}
        <div className="relative">


          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {timeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.3, duration: 0.9 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -16, scale: 1.05 }}
                  className="relative group"
                >
                  <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 md:p-12 border border-white/20 shadow-2xl hover:shadow-blue-500/30 hover:border-blue-400/40 transition-all duration-500 
                    flex flex-col h-full min-h-[600px] md:min-h-[680px]" // Equal height guaranteed
                  >
                    {/* MONTH BADGE */}
                    <div className="inline-block text-center px-4 py-2 rounded-full bg-blue-500/20 text-blue-200 text-sm font-semibold uppercase tracking-wider mb-6">
                      {item.month}
                    </div>

                    {/* ICON */}
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-8 shadow-xl ring-8 ring-blue-400/30 mx-auto">
                      <Icon className="w-12 h-12 text-white" />
                    </div>

                    {/* TITLE */}
                    <h3 className="text-3xl md:text-4xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-200">
                      {item.title}
                    </h3>

                    {/* POINTS - Takes remaining space */}
                    <ul className="space-y-4 flex-1 flex flex-col justify-start">
                      {item.points.map((point, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.3 + i * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-4 text-blue-100 text-lg"
                        >
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mt-0.5">
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </span>
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { Building2, ShieldCheck, Users } from "lucide-react";
import startupTimes from "../../assets/images/startupTimes.jpg";

export default function TrustBar() {
  return (
    <section className="bg-[#0B1C2D] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        >
          {/* LEFT – BRAND */}
          <div className="text-center md:text-left">
            <span className="inline-block bg-blue-400/10 text-blue-300 text-xs font-semibold px-4 py-2 rounded-full mb-5">
              TRUSTED ECOSYSTEM
            </span>

            <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-snug">
              A <span className="text-blue-400">Startup Times</span> Initiative
            </h3>

            <p className="mt-4 text-blue-200 max-w-md">
              ST Academy is powered by Startup Times — a growing startup
              ecosystem focused on building talent, startups, and careers.
            </p>

            {/* BRAND IMAGE */}
            <img
              src={startupTimes}
              alt="Startup Times"
              className="mt-6 rounded-2xl w-full max-w-xs mx-auto md:mx-0"
            />
          </div>

          {/* RIGHT – TRUST POINTS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <TrustItem
              icon={Building2}
              title="Real Startup Ecosystem"
              desc="Backed by active startups & founders"
            />
            <TrustItem
              icon={Users}
              title="Industry Mentors"
              desc="Learn directly from professionals"
            />
            <TrustItem
              icon={ShieldCheck}
              title="Trusted & Transparent"
              desc="Clear process. No false promises."
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TrustItem({ icon: Icon, title, desc }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-white/5 border border-white/10 rounded-2xl p-6"
    >
      <div className="w-14 h-14 mx-auto rounded-full bg-blue-400/20 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7 text-blue-300" />
      </div>

      <h4 className="text-white font-semibold text-sm">
        {title}
      </h4>

      <p className="mt-2 text-blue-200 text-xs">
        {desc}
      </p>
    </motion.div>
  );
}

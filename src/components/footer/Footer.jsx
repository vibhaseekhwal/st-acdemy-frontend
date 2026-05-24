// Footer.jsx
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
} from "lucide-react";
import footerImg from "../../assets/images/footerImg.webp";
import { Link } from "react-router-dom"; // ← important: real navigation ke liye

export default function Footer() {
  return (
    <footer className="bg-[#0B1C2D] text-white pt-16">
      {/* TOP SECTION */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* LEFT - Text & Social */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">ST Academy</h2>

          <p className="text-gray-300 max-w-md leading-relaxed">
            Learn real-world sales skills, gain hands-on experience,
            and get placed with growing startups.
            <br />
            <span className="text-blue-400 font-semibold">
              A Startup Times Initiative
            </span>
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            {[
              { Icon: Facebook, href: "https://facebook.com/stacademy" },
              { Icon: Instagram, href: "https://instagram.com/stacademy" },
              { Icon: Linkedin, href: "https://linkedin.com/company/stacademy" },
              { Icon: Twitter, href: "https://x.com/stacademy" },
              { Icon: Mail, href: "mailto:support@stacademy.com" },
            ].map(({ Icon, href }, i) => (
              <motion.a
                key={i}
                whileHover={{ scale: 1.2, y: -4 }}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* RIGHT - Image (hidden on mobile) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="hidden md:block"
        >
          <img
            src={footerImg}
            alt="ST Academy Illustration"
            className="w-full max-w-lg ml-auto"
          />
        </motion.div>
      </div>

      {/* MIDDLE - Links Columns */}
      <div className="border-t border-white/10 mt-14 pt-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <FooterColumn
            title="Academy"
            links={[
              { label: "How It Works", to: "/#how-it-works" },
              { label: "Why Join ST Academy?", to: "/#why-join" },
              { label: "Program Timeline", to: "/#program-timeline" },
            ]}
          />

          <FooterColumn
            title="Programs"
            links={[
              { label: "B2B Sales Training", to: "/program" },
              { label: "B2C Sales Training", to: "/program" },
              { label: "Consultative Selling", to: "/program" },
            ]}
          />

          <FooterColumn
            title="Support"
            links={[
              { label: "Contact Us", to: "/contact" },
              // { label: "FAQs", to: "/faqs" },
              { label: "Help Center", to: "/help" },
            ]}
          />

          <FooterColumn
            title="Legal"
            links={[
              { label: "Privacy Policy", to: "/terms/privacy-policy" },
              { label: "Terms & Conditions", to: "/terms/terms-and-conditions" },
              { label: "Refund Policy", to: "/terms/refund-policy" },
            ]}
          />
        </div>
      </div>

      {/* BOTTOM - Copyright */}
      <div className="border-t border-white/10 mt-10 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} ST Academy · Powered by Startup Times
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="font-bold mb-4 text-white">{title}</h4>
      <ul className="space-y-2.5">
        {links.map(({ label, to }, i) => (
          <li key={i}>
            <Link
              to={to}
              className="text-gray-300 hover:text-blue-400 transition duration-200"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
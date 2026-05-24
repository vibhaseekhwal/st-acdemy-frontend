import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { applyUser } from "../apiRoutes/apiRoute"; // <-- path confirm kar lena
import applyNow2 from "../assets/images/applyNow2.png";


export default function Apply() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return; // prevent double submit

    const formData = new FormData(e.target);

    const payload = {
      name: formData.get("name")?.toString().trim(),
      email: formData.get("email")?.toString().trim(),
      phone: formData.get("phone")?.toString().trim(),
      age: Number(formData.get("age")),
      education: formData.get("education")?.toString().trim(),
      city: formData.get("city")?.toString().trim(),
      whySales: formData.get("whySales")?.toString().trim(),
      availability: formData.get("availability"),
    };

    // Client-side validation
    if (
      !payload.name ||
      !payload.email ||
      !payload.phone ||
      !payload.city ||
      !payload.whySales
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!payload.availability) {
      toast.error("Please select your availability");
      return;
    }

    if (isNaN(payload.age) || payload.age < 18 || payload.age > 60) {
      toast.error("Please enter a valid age (18-60)");
      return;
    }

    setLoading(true);

    try {
      console.log("Sending payload:", payload); // debugging ke liye

      const response = await applyUser(payload);

      console.log("API Response:", response); // success log

      // Save token
      if (response.token) {
        localStorage.setItem("stUserToken", response.token);
        localStorage.setItem("stUserName", response.user.name);
      }

      // Dispatch custom event
      window.dispatchEvent(new Event("authChange"));

      toast.success(
        response.message || "Application submitted successfully! 🎉"
      );

      // 5 seconds delay ke baad redirect
      setTimeout(() => {
        navigate("/exam-instructions");
      }, 5000);
    } catch (error) {
      console.error("API Error:", error); // error log

      let errorMsg = "Something went wrong. Please try again.";

      if (error?.response?.data?.message) {
        errorMsg = error.response.data.message;
      } else if (error?.message) {
        errorMsg = error.message;
      }

      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gradient-to-br from-gray-50 via-white to-[#0B1C2D]/5 py-16 md:py-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-6 py-2 rounded-full bg-[#0B1C2D]/10 text-[#0B1C2D] text-sm font-bold uppercase tracking-wider mb-4">
            Limited Seats – Batch 1
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
            Start Your Sales Journey
            <span className="block text-[#0B1C2D] mt-2">With ST Academy</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 items-start">
          {/* LEFT INFO */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <div className="sticky top-8">
              <img
                src={applyNow2}
                alt="Apply to ST Academy"
                className="w-full max-w-lg mx-auto drop-shadow-2xl"
              />

              <div className="mt-10 bg-gradient-to-br from-[#0B1C2D] to-[#0B1C2D]/90 text-white rounded-3xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold mb-6">Why Join Now?</h3>
                <ul className="space-y-4 text-lg">
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-sm font-bold">✓</span>
                    </div>
                    Completely Free Training
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-sm font-bold">✓</span>
                    </div>
                    Real Sales Experience
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-sm font-bold">✓</span>
                    </div>
                    Placement with Top Startups
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FloatingInput
                name="name"
                icon={User}
                label="Full Name"
                required
              />
              <FloatingInput
                name="email"
                icon={Mail}
                label="Email"
                type="email"
                required
              />
              <FloatingInput
                name="phone"
                icon={Phone}
                label="Mobile Number"
                required
              />
              <FloatingInput
                name="age"
                label="Age"
                type="number"
                min="18"
                max="60"
                required
              />

              <div className="relative">
                <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                <select
                  name="education"
                  required
                  className="w-full bg-transparent border border-gray-300 rounded-xl px-4 pl-12 py-4 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0B1C2D] focus:border-transparent peer"
                >
                  <option value="" disabled selected hidden></option>
                  <option>12th Pass</option>
                  <option>Graduate</option>
                  <option>Post Graduate</option>
                  <option>Other</option>
                </select>
                <label className="absolute left-12 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none transition-all peer-focus:-top-3 peer-focus:left-4 peer-focus:text-xs peer-focus:text-[#0B1C2D] peer-focus:bg-white peer-focus:px-2 peer-valid:-top-3 peer-valid:left-4 peer-valid:text-xs peer-valid:text-[#0B1C2D] peer-valid:bg-white peer-valid:px-2">
                  Education
                </label>
              </div>

              <FloatingInput name="city" icon={MapPin} label="City" required />
            </div>

            <div className="mt-6 relative">
              <textarea
                name="whySales"
                rows={4}
                required
                placeholder=" "
                className="w-full bg-transparent border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#0B1C2D] focus:border-transparent peer"
              />
              <label className="absolute left-5 top-4 text-gray-500 pointer-events-none transition-all peer-focus:-top-3 peer-focus:left-4 peer-focus:text-xs peer-focus:text-[#0B1C2D] peer-focus:bg-white peer-focus:px-2 peer-valid:-top-3 peer-valid:left-4 peer-valid:text-xs peer-valid:text-[#0B1C2D] peer-valid:bg-white peer-valid:px-2">
                Why do you want to build a career in sales?
              </label>
            </div>

            <div className="mt-6">
              <p className="text-lg font-semibold mb-4">
                Can you commit full-time for 3 months?
              </p>
              <div className="flex gap-8">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="availability"
                    value="yes"
                    required
                    className="w-5 h-5 text-[#0B1C2D]"
                  />
                  <span className="text-gray-700 font-medium">
                    Yes, fully available
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="availability" value="no" />
                  <span className="text-gray-700 font-medium">No</span>
                </label>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              type="submit"
              disabled={loading}
              className={`mt-10 w-full bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/90 text-white font-bold text-xl py-5 rounded-2xl shadow-xl flex items-center justify-center gap-4 transition-all duration-300 ${
                loading
                  ? "opacity-80 cursor-not-allowed"
                  : "hover:shadow-2xl hover:shadow-[#0B1C2D]/40"
              }`}
            >
              {loading ? (
                <>
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting Application...
                </>
              ) : (
                <>
                  Submit Application
                  <ArrowRight className="w-6 h-6" />
                </>
              )}
            </motion.button>

            <p className="mt-6 text-center text-gray-600">
              Selected candidates will proceed to the entrance exam
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function FloatingInput({ icon: Icon, label, name, ...props }) {
  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
      )}
      <input
        name={name}
        {...props}
        className={`w-full bg-transparent border border-gray-300 rounded-xl px-5 ${
          Icon ? "pl-12" : ""
        } py-4 focus:outline-none focus:ring-2 focus:ring-[#0B1C2D] focus:border-transparent peer`}
      />
      <label
        className={`absolute ${
          Icon ? "left-12" : "left-5"
        } top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none transition-all peer-focus:-top-3 peer-focus:left-4 peer-focus:text-xs peer-focus:text-[#0B1C2D] peer-focus:bg-white peer-focus:px-2 peer-valid:-top-3 peer-valid:left-4 peer-valid:text-xs peer-valid:text-[#0B1C2D] peer-valid:bg-white peer-valid:px-2`}
      >
        {label}
      </label>
    </div>
  );
}

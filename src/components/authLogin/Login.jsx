import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../../apiRoutes/apiRoute";
import ForgotPasswordModal from "./ForgotPasswordModal";
import NewPasswordModal from "./NewPasswordModal";
import OtpVerificationModal from "./OtpVerificationModal";
import loginImg from "../../assets/images/loginImg.png";


export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [showNewPasswordModal, setShowNewPasswordModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);

  const [tempEmail, setTempEmail] = useState("");
  const [tempNewPassword, setTempNewPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const credentials = {
      emailOrPhone: formData.get("emailOrPhone")?.toString().trim(),
      password: formData.get("password")?.toString(),
    };

    if (!credentials.emailOrPhone || !credentials.password) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await loginUser(credentials);
      localStorage.setItem("stUserToken", response.token);
      localStorage.setItem("stUserName", response.user.name);
      console.log(response);

      // Dispatch custom event
      window.dispatchEvent(new Event("authChange"));

      toast.success("Login successful! 🎉");
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const openNewPassword = (email) => {
    setTempEmail(email);
    setShowForgotModal(false);
    setShowNewPasswordModal(true);
  };

  const openOtpModal = (email, newPassword) => {
    setTempEmail(email);
    setTempNewPassword(newPassword);
    setShowNewPasswordModal(false);
    setShowOtpModal(true);
  };

  return (
    <section className="bg-gradient-to-br from-gray-50 via-white to-[#0B1C2D]/5 py-16 md:py-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* HEADER - SAME AS APPLY */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-6 py-2 rounded-full bg-[#0B1C2D]/10 text-[#0B1C2D] text-sm font-bold uppercase tracking-wider mb-4">
            Welcome Back
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
            Log in to Your Account
            <span className="block text-[#0B1C2D] mt-2">ST Academy</span>
          </h1>
        </motion.div>

        {/* SAME GRID AS APPLY PAGE */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_2fr] gap-12 items-center">
          {/* LEFT - ILLUSTRATION (LOGIN THEME) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <div className="sticky top-8">
              <img
                src={loginImg}
                alt="Login to ST Academy"
                className="w-full max-w-lg mx-auto drop-shadow-2xl"
              />
            </div>
          </motion.div>

          {/* RIGHT - LOGIN FORM (SAME STYLE AS APPLY) */}
          <motion.form
            onSubmit={handleLogin}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50"
          >
            <div className="space-y-6">
              <FloatingInput
                icon={Mail}
                label="Email or Phone"
                name="emailOrPhone"
                type="text"
                required
              />

              <FloatingInput
                icon={Lock}
                label="Password"
                name="password"
                type="password"
                required
              />
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-[#0B1C2D] font-semibold hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <motion.button
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              type="submit"
              disabled={loading}
              className={`mt-5 w-full bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/90 text-white font-bold text-1xl py-3 rounded-2xl shadow-xl flex items-center justify-center gap-4 transition-all duration-300 ${
                loading
                  ? "opacity-80 cursor-not-allowed"
                  : "hover:shadow-2xl hover:shadow-[#0B1C2D]/40"
              }`}
            >
              {loading ? (
                <>
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                  Logging in...
                </>
              ) : (
                <>
                  Login to Dashboard
                  <ArrowRight className="w-6 h-6" />
                </>
              )}
            </motion.button>

            <p className="mt-8 text-center text-gray-600">
              New to ST Academy?{" "}
              <a
                href="/apply"
                className="text-[#0B1C2D] font-bold hover:underline"
              >
                Apply Now
              </a>
            </p>
          </motion.form>
        </div>
      </div>

      {/* MODALS (same as before) */}
      <ForgotPasswordModal
        isOpen={showForgotModal}
        onClose={() => setShowForgotModal(false)}
        onNext={openNewPassword}
      />
      <NewPasswordModal
        isOpen={showNewPasswordModal}
        onClose={() => setShowNewPasswordModal(false)}
        onNext={openOtpModal}
        email={tempEmail}
      />
      <OtpVerificationModal
        isOpen={showOtpModal}
        onClose={() => setShowOtpModal(false)}
        email={tempEmail}
        newPassword={tempNewPassword}
      />
    </section>
  );
}

// SAME FloatingInput as Apply page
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

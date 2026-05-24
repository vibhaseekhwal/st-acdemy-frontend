import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { User, LogOut, ChevronDown, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../authLogin/useAuth";
import { getApplicationStatus } from "../../apiRoutes/apiRoute";

const navItem = ({ isActive }) =>
  `text-sm font-semibold transition ${
    isActive
      ? "text-[#0B1C2D] border-b-2 border-[#0B1C2D]"
      : "text-gray-700 hover:text-[#0B1C2D]"
  }`;

export default function DesktopHeader() {
  const navigate = useNavigate();
  const { isLoggedIn, userName } = useAuth();

  const [showDropdown, setShowDropdown] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [loadingStatus, setLoadingStatus] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      setApplicationStatus(null);
      setLoadingStatus(false);
      return;
    }

    const fetchStatus = async () => {
      setLoadingStatus(true);
      try {
const data = await getApplicationStatus();
const status = data?.status || data?.applicationStatus || "UNKNOWN";
        setApplicationStatus(status);
        console.log("Extracted Status:", status);
      } catch (err) {
        console.error("API Call Failed:", err.response || err);
        // Optional: toast nahi dikhana header mein
        // toast.error("Failed to fetch status");
        setApplicationStatus(null); // Fallback
      } finally {
        setLoadingStatus(false);
      }
    };

    fetchStatus();
  }, [isLoggedIn]);

  const handleLogout = () => {
    localStorage.removeItem("stUserToken");
    localStorage.removeItem("stUserName");
    window.dispatchEvent(new Event("authChange"));
    toast.success("Logged out successfully");

    setApplicationStatus(null);
    setShowDropdown(false);
    navigate("/");
  };

  // Final logic jo tu chahta hai:
  const showApply = !isLoggedIn; // Login karte hi hide
  const showExam = isLoggedIn && applicationStatus === "APPLIED";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[70px] flex items-center justify-between">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-black text-[#0B1C2D] cursor-pointer"
        onClick={() => navigate("/")}
      >
        ST Academy
      </motion.div>

      <nav className="hidden md:flex items-center gap-8 lg:gap-10">
        <NavLink to="/" className={navItem}>Home</NavLink>
        <NavLink to="/program" className={navItem}>Program</NavLink>

        {showApply && (
          <NavLink to="/apply" className={navItem}>Apply</NavLink>
        )}

        <NavLink to="/results" className={navItem}>Results</NavLink>

        <NavLink to="/contact" className={navItem}>Contact us</NavLink>

        {loadingStatus && isLoggedIn ? (
          <span className="text-sm text-gray-400 flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
          </span>
        ) : showExam ? (
          <NavLink to="/exam-instructions" className={navItem}>Exam</NavLink>
        ) : null}

        {!isLoggedIn ? (
          <NavLink to="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#0B1C2D] text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition"
            >
              Login
            </motion.button>
          </NavLink>
        ) : (
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 bg-[#0B1C2D]/10 px-5 py-3 rounded-full text-[#0B1C2D] font-bold hover:bg-[#0B1C2D]/20 transition"
            >
              <div className="w-8 h-8 rounded-full bg-[#0B1C2D] flex items-center justify-center text-white font-bold">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="hidden lg:block">{userName}</span>
              <ChevronDown className={`w-4 h-4 transition ${showDropdown ? "rotate-180" : ""}`} />
            </motion.button>

            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50"
                >
                  <button
                    onClick={() => {
                      navigate("/dashboard");
                      setShowDropdown(false);
                    }}
                    className="w-full flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition text-left"
                  >
                    <User className="w-5 h-5 text-[#0B1C2D]" />
                    <span className="font-medium text-gray-800">View Profile</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-4 px-6 py-4 hover:bg-red-50 transition text-red-600 text-left"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </nav>
    </div>
  );
}
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { User, LogOut, ChevronDown, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../authLogin/useAuth";
import { getApplicationStatus } from "../../apiRoutes/apiRoute"; // ← Nayi API import

const mobileItem = ({ isActive }) =>
  `text-lg font-semibold py-3 transition relative ${
    isActive
      ? "text-[#0B1C2D] after:absolute after:left-0 after:bottom-0 after:w-full after:h-1 after:bg-[#0B1C2D] after:rounded-full"
      : "text-gray-700 hover:text-[#0B1C2D]"
  }`;

export default function MobileHeader() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { isLoggedIn, userName } = useAuth();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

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
        const data = await getApplicationStatus(); // ← Nayi API call
        const status = data?.status || data?.applicationStatus || data || "UNKNOWN";
        setApplicationStatus(status);
      } catch (err) {
        console.error("Mobile - Status API Failed:", err.response || err);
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
    setShowProfileDropdown(false);
    setOpen(false);
    navigate("/");
  };

  // Final logic:
  const showApply = !isLoggedIn;
  const showExam = isLoggedIn && applicationStatus === "APPLIED";

  return (
    <>
      {/* Top Bar */}
      <div className="h-[60px] px-4 flex items-center justify-between bg-white shadow-sm md:hidden">
        <div
          className="text-2xl font-black text-[#0B1C2D] cursor-pointer"
          onClick={() => navigate("/")}
        >
          ST Academy
        </div>

        <button onClick={() => setOpen(true)}>
          <div className="space-y-1.5">
            <span className="block w-7 h-0.5 bg-[#0B1C2D]"></span>
            <span className="block w-7 h-0.5 bg-[#0B1C2D]"></span>
            <span className="block w-7 h-0.5 bg-[#0B1C2D]"></span>
          </div>
        </button>
      </div>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 w-[85%] max-w-sm h-full bg-white z-50 shadow-2xl flex flex-col md:hidden"
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-black text-[#0B1C2D]">Menu</h2>
                  <button onClick={() => setOpen(false)}>
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {!isLoggedIn ? (
                  <NavLink
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="block w-full bg-[#0B1C2D] text-white text-center py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition"
                  >
                    Login
                  </NavLink>
                ) : (
                  <div className="relative">
                    <button
                      onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                      className="w-full flex items-center justify-between bg-[#0B1C2D]/10 px-5 py-4 rounded-2xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#0B1C2D] flex items-center justify-center text-white font-bold text-xl">
                          {userName.charAt(0).toUpperCase()}
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-[#0B1C2D]">{userName}</p>
                          <p className="text-sm text-gray-600">View profile</p>
                        </div>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-[#0B1C2D] transition ${showProfileDropdown ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence>
                      {showProfileDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="mt-3 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
                        >
                          <button
                            onClick={() => {
                              navigate("/dashboard");
                              setOpen(false);
                              setShowProfileDropdown(false);
                            }}
                            className="w-full flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition"
                          >
                            <User className="w-5 h-5 text-[#0B1C2D]" />
                            <span className="font-medium">View Profile</span>
                          </button>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-4 px-6 py-4 hover:bg-red-50 transition text-red-600"
                          >
                            <LogOut className="w-5 h-5" />
                            <span className="font-medium">Logout</span>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              <nav className="flex-1 px-6 py-8">
                <div className="flex flex-col gap-2">
                  <NavLink to="/" className={mobileItem} onClick={() => setOpen(false)}>Home</NavLink>
                  <NavLink to="/program" className={mobileItem} onClick={() => setOpen(false)}>Program</NavLink>

                  {loadingStatus && isLoggedIn ? (
                    <span className="text-lg text-gray-400 flex items-center gap-2 py-3">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Loading...
                    </span>
                  ) : (
                    <>
                      {showApply && (
                        <NavLink to="/apply" className={mobileItem} onClick={() => setOpen(false)}>
                          Apply Now
                        </NavLink>
                      )}
                      <NavLink to="/results" className={mobileItem} onClick={() => setOpen(false)}>
                        Results
                      </NavLink>
                      <NavLink to="/contact" className={mobileItem} onClick={() => setOpen(false)}>
                        Contact Us
                      </NavLink>
                      {showExam && (
                        <NavLink to="/exam-instructions" className={mobileItem} onClick={() => setOpen(false)}>
                          Exam
                        </NavLink>
                      )}
                    </>
                  )}
                </div>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
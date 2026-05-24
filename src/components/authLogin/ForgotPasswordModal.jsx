import { useState } from "react";
import { FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import { forgotPassword } from "../../apiRoutes/apiRoute";

export default function ForgotPasswordModal({ isOpen, onClose, onNext }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }

    setLoading(true);
    try {
      await forgotPassword({ email });
      onNext(email);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Forgot Password?</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX className="w-8 h-8" />
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-5">
          Enter your registered email address. We'll send an OTP to reset your password.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your applyed email"
            className="w-full border-2 border-gray-300 rounded-2xl sm:rounded-3xl px-5 py-4 text-xl focus:outline-none focus:border-[#0B1C2D] focus:ring-4 focus:ring-[#0B1C2D]/20"
            required
          />

          <div className="flex gap-8 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border-2 border-gray-300 rounded-3xl font-bold text-1xl text-gray-700 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/90 text-white py-3 rounded-3xl font-black text-1xl flex items-center justify-center gap-4 disabled:opacity-70"
            >
              {loading && <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />}
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
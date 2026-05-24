import { useState } from "react";
import { FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import { adminForgotPassword } from "../../../apiRoutes/adminAuthRoute";

export default function AdminForgotPasswordModal({ isOpen, onClose, onNext }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter admin email");
      return;
    }

    setLoading(true);
    try {
      await adminForgotPassword({ email });
      onNext(email);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black text-gray-900">Admin Password Reset</h2>
          <button onClick={onClose}><FiX className="w-7 h-7" /></button>
        </div>

        <p className="text-gray-600 mb-8 text-lg">Enter your admin email to receive OTP</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@stacademy.com"
            className="w-full border-2 border-gray-300 rounded-2xl px-6 py-5 text-lg focus:outline-none focus:border-[#0B1C2D]"
            required
          />

          <div className="flex gap-6 mt-10">
            <button type="button" onClick={onClose} className="flex-1 py-4 border-2 border-gray-300 rounded-2xl font-bold text-gray-700 hover:bg-gray-50">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="flex-1 bg-red-600 text-white py-4 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 disabled:opacity-70">
              {loading && <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />}
              Send OTP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
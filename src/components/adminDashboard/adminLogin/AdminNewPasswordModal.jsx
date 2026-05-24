import { useState } from "react";
import { FiX } from "react-icons/fi";
import { toast } from "react-toastify";

export default function AdminNewPasswordModal({ isOpen, onClose, onNext, email }) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    onNext(email, newPassword);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black text-gray-900">New Admin Password</h2>
          <button onClick={onClose}><FiX className="w-7 h-7" /></button>
        </div>

        <p className="text-gray-600 mb-8 text-lg">Set a strong password for admin account</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New Password"
            className="w-full border-2 border-gray-300 rounded-2xl px-6 py-5 text-lg focus:outline-none focus:border-[#0B1C2D]"
            required
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            className="w-full border-2 border-gray-300 rounded-2xl px-6 py-5 text-lg focus:outline-none focus:border-[#0B1C2D]"
            required
          />

          <div className="flex gap-6 mt-10">
            <button type="button" onClick={onClose} className="flex-1 py-4 border-2 border-gray-300 rounded-2xl font-bold text-gray-700 hover:bg-gray-50">
              Cancel
            </button>
            <button type="submit" className="flex-1 bg-red-600 text-white py-4 rounded-2xl font-bold text-xl">
              Continue to OTP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
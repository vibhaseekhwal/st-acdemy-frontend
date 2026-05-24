import { useState } from "react";
import { FiX } from "react-icons/fi";
import { toast } from "react-toastify";

export default function NewPasswordModal({ isOpen, onClose, onNext, email }) {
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
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Create New Password</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX className="w-8 h-8" />
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-5">
          Your new password must be different from previous ones
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            className="w-full border-2 border-gray-300 rounded-2xl sm:rounded-3xl px-4 py-4 text-xl focus:outline-none focus:border-[#0B1C2D] focus:ring-4 focus:ring-[#0B1C2D]/20"
            required
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="w-full border-2 border-gray-300 rounded-2xl sm:rounded-3xl px-4 py-4 text-xl focus:outline-none focus:border-[#0B1C2D] focus:ring-4 focus:ring-[#0B1C2D]/20"
            required
          />

          <div className="flex gap-8 mt-5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border-2 border-gray-300 rounded-3xl font-bold text-1xl text-gray-700 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/90 text-white py-3 rounded-3xl font-black text-1xl"
            >
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
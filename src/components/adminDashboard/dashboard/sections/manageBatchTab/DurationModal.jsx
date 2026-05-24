import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { setDurationAdmin } from "../../../../../apiRoutes/batcheAndQuestionRoutes";

export default function DurationModal({ isOpen, onClose, currentDuration, onSuccess }) {
  const [duration, setDuration] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDuration(currentDuration !== null ? String(currentDuration) : "");
    }
  }, [isOpen, currentDuration]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const num = Number(duration);

    if (isNaN(num) || num < 1) {
      toast.error("Please enter a valid duration (1 minute or more)");
      return;
    }

    setLoading(true);
    try {
      // API call karo aur response ko log karo
      const response = await setDurationAdmin({ duration: num });
      console.log("setDuration response:", response); // debug

      toast.success("Exam duration saved successfully!");
      onSuccess(); // fetchDuration call karega → fresh data layega
      onClose();
    } catch (error) {
      console.error("setDuration error:", error.response || error);
      toast.error(error?.response?.data?.message || "Failed to save duration");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {currentDuration !== null ? "Update Exam Duration" : "Set Exam Duration"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2">
              Duration (in minutes)
            </label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="1"
              placeholder="e.g. 60"
              className="w-full border-2 border-gray-300 rounded-xl px-5 py-4 text-lg focus:outline-none focus:border-[#0B1C2D] focus:ring-4 focus:ring-[#0B1C2D]/20"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-[#0B1C2D] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 disabled:opacity-70 transition"
            >
              {loading && <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />}
              Save Duration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
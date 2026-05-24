import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { createBatch, updateBatch } from "../../../../../apiRoutes/batcheAndQuestionRoutes";

export default function AddUpdateBatchModal({ isOpen, onClose, batchToEdit, refreshBatches }) {
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (batchToEdit) {
      setName(batchToEdit.name);
      setStartDate(batchToEdit.startDate.split("T")[0]);
      setIsActive(batchToEdit.isActive);
    } else {
      setName("");
      setStartDate("");
      setIsActive(true);
    }
  }, [batchToEdit, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !startDate) {
      toast.error("Please fill all fields");
      return;
    }

    const payload = { name, startDate, isActive };
    setLoading(true);

    try {
      if (batchToEdit) {
        await updateBatch(batchToEdit._id, payload);
        toast.success("Batch updated successfully");
      } else {
        await createBatch(payload);
        toast.success("Batch created successfully");
      }
      refreshBatches();
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {batchToEdit ? "Update Batch" : "Add New Batch"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Batch Name"
            className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#0B1C2D]"
            required
          />

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#0B1C2D]"
            required
          />

          <div>
            <p className="font-semibold mb-3">Batch Status</p>
            <div className="flex gap-8">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  checked={isActive}
                  onChange={() => setIsActive(true)}
                  className="w-5 h-5 text-[#0B1C2D]"
                />
                <span className="font-medium">Active</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  checked={!isActive}
                  onChange={() => setIsActive(false)}
                  className="w-5 h-5 text-[#0B1C2D]"
                />
                <span className="font-medium">Inactive</span>
              </label>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-4 border border-gray-300 rounded-xl font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-[#0B1C2D] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {loading && <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />}
              {batchToEdit ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
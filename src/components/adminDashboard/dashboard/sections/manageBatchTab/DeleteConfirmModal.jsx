import { toast } from "react-toastify";
import { deleteBatch } from "../../../../../apiRoutes/batcheAndQuestionRoutes";
import { useState } from "react";

export default function DeleteConfirmModal({ isOpen, onClose, batchToDelete, refreshBatches }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!batchToDelete) return;
    setLoading(true);
    try {
      await deleteBatch(batchToDelete._id);
      toast.success("Batch deleted successfully");
      refreshBatches();
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete batch");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Delete Batch?</h2>
        <p className="text-gray-600 mb-8">
          Are you sure you want to delete <span className="font-bold text-red-600">"{batchToDelete?.name}"</span>?
          <br />
          <span className="text-red-600 font-semibold">Warning: All questions in this batch will also be permanently deleted.</span>
        </p>

        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 py-4 border border-gray-300 rounded-xl font-bold"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 bg-red-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 disabled:opacity-70"
          >
            {loading && <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />}
            Delete Batch
          </button>
        </div>
      </div>
    </div>
  );
}
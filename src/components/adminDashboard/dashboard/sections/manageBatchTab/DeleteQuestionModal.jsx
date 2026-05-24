import { toast } from "react-toastify";
import { deleteQuestion } from "../../../../../apiRoutes/batcheAndQuestionRoutes";
import { useState } from "react";

export default function DeleteQuestionModal({ isOpen, onClose, questionId, questionText, refreshQuestions }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteQuestion(questionId);
      toast.success("Question deleted");
      refreshQuestions();
      onClose();
    } catch (error) {
      toast.error("Failed to delete question");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8">
        <h2 className="text-2xl font-bold mb-4">Delete Question?</h2>
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete this question?
          <br />
          <span className="font-medium text-gray-800">"{questionText}"</span>
        </p>
        <div className="flex gap-4">
          <button onClick={onClose} className="flex-1 py-3 border border-gray-300 rounded-xl font-bold">
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {loading && <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
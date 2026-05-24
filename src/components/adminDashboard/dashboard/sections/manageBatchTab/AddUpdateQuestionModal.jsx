import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { addQuestion, updateQuestion } from "../../../../../apiRoutes/batcheAndQuestionRoutes";

export default function AddUpdateQuestionModal({ isOpen, onClose, questionToEdit, batchId, refreshQuestions }) {
  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctOption, setCorrectOption] = useState("A"); // A B C D
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (questionToEdit) {
      setQuestion(questionToEdit.question);
      setOptionA(questionToEdit.options[0] || "");
      setOptionB(questionToEdit.options[1] || "");
      setOptionC(questionToEdit.options[2] || "");
      setOptionD(questionToEdit.options[3] || "");

      // Find which option is correct (A B C D)
      const correctIndex = questionToEdit.options.findIndex(opt => opt.trim() === questionToEdit.correctAnswer.trim());
      setCorrectOption(["A", "B", "C", "D"][correctIndex] || "A");

      setIsActive(questionToEdit.isActive);
    } else {
      setQuestion("");
      setOptionA(""); setOptionB(""); setOptionC(""); setOptionD("");
      setCorrectOption("A");
      setIsActive(true);
    }
  }, [questionToEdit, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const options = [optionA, optionB, optionC, optionD].map(opt => opt.trim());
    if (!question.trim() || options.some(opt => !opt)) {
      toast.error("Please fill all fields");
      return;
    }

    const payload = {
      batchId,
      question: question.trim(),
      options,
      correctOption, // <-- sirf "A", "B", "C", "D" send kar rahe hain
      isActive,
    };

    // Update ke case mein batchId nahi bhejna (optional)
    if (questionToEdit) {
      delete payload.batchId;
    }

    setLoading(true);
    try {
      if (questionToEdit) {
        await updateQuestion(questionToEdit._id, payload);
        toast.success("Question updated successfully!");
      } else {
        await addQuestion(payload);
        toast.success("Question added successfully!");
      }
      refreshQuestions();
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
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 max-h-screen overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">
          {questionToEdit ? "Update Question" : "Add New Question"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Enter question"
            className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#0B1C2D] resize-none"
            rows="3"
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["A", "B", "C", "D"].map((label, idx) => (
              <div key={label}>
                <label className="flex items-center gap-3 mb-2">
                  <input
                    type="radio"
                    name="correct"
                    checked={correctOption === label}
                    onChange={() => setCorrectOption(label)}
                    className="w-5 h-5 text-[#0B1C2D]"
                  />
                  <span className="font-medium">Correct Answer: {label}</span>
                </label>
                <input
                  type="text"
                  value={idx === 0 ? optionA : idx === 1 ? optionB : idx === 2 ? optionC : optionD}
                  onChange={(e) => {
                    if (idx === 0) setOptionA(e.target.value);
                    else if (idx === 1) setOptionB(e.target.value);
                    else if (idx === 2) setOptionC(e.target.value);
                    else setOptionD(e.target.value);
                  }}
                  placeholder={`Option ${label}`}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B1C2D]"
                  required
                />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-8">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-5 h-5 text-[#0B1C2D] rounded"
              />
              <span className="font-medium">Active</span>
            </label>
          </div>

          <div className="flex gap-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 border border-gray-300 rounded-xl font-bold">
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-[#0B1C2D] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading && <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {questionToEdit ? "Update" : "Add"} Question
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
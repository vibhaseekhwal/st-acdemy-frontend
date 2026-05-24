import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, CheckCircle, XCircle, Edit, Trash, Clock } from "lucide-react";
import { toast } from "react-toastify";
import { 
  getAllBatches, 
  getAllQuestionsByBatchAdmin,
  getDurationAdmin, 
} from "../../../../../apiRoutes/batcheAndQuestionRoutes";
import AddUpdateBatchModal from "./AddUpdateBatchModal";
import DeleteConfirmModal from "./DeleteConfirmModal";
import AddUpdateQuestionModal from "./AddUpdateQuestionModal";
import DeleteQuestionModal from "./DeleteQuestionModal";
import DurationModal from "./DurationModal"; // <-- new modal

export default function ManageBatches() {
  const [batches, setBatches] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [filter, setFilter] = useState("all");
  const [duration, setDuration] = useState(null); // { duration: 50 }
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAddUpdateModal, setShowAddUpdateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
  const [showDeleteQuestionModal, setShowDeleteQuestionModal] = useState(false);
  const [showDurationModal, setShowDurationModal] = useState(false);
  const [batchToEdit, setBatchToEdit] = useState(null);
  const [batchToDelete, setBatchToDelete] = useState(null);
  const [questionToEdit, setQuestionToEdit] = useState(null);
  const [questionToDelete, setQuestionToDelete] = useState(null);

  const fetchBatches = async () => {
    try {
      const response = await getAllBatches();
      setBatches(response);

      if (selectedBatch) {
        const updated = response.find(b => b._id === selectedBatch._id);
        if (updated) setSelectedBatch(updated);
        else setSelectedBatch(response.find(b => b.isActive) || response[0] || null);
      } else if (response.length > 0) {
        setSelectedBatch(response.find(b => b.isActive) || response[0]);
      }
    } catch (error) {
      toast.error("Failed to load batches");
    }
  };

  const fetchQuestions = async () => {
    if (!selectedBatch) return;
    try {
      const response = await getAllQuestionsByBatchAdmin(selectedBatch._id);
      setQuestions(response || []);
      applyFilter(response || [], filter);
    } catch (error) {
      toast.error("Failed to load questions");
    }
  };

const fetchDuration = async () => {
  try {
    const response = await getDurationAdmin();
    console.log("Fetched duration response:", response);
    setDuration(response?.duration ?? null);
  } catch (error) {
    console.error("Duration fetch failed:", error);
    setDuration(null);
  }
};

  const applyFilter = (qs, f) => {
    let filtered = qs;
    if (f === "active") filtered = qs.filter(q => q.isActive);
    else if (f === "inactive") filtered = qs.filter(q => !q.isActive);
    setFilteredQuestions(filtered);
  };

  useEffect(() => {
    fetchBatches();
    fetchDuration();
  }, []);

  useEffect(() => {
    if (selectedBatch) fetchQuestions();
  }, [selectedBatch]);

  useEffect(() => {
    applyFilter(questions, filter);
  }, [filter, questions]);

  const counts = {
    all: questions.length,
    active: questions.filter(q => q.isActive).length,
    inactive: questions.filter(q => !q.isActive).length,
  };

  const handleBatchSelect = (batch) => {
    setSelectedBatch(batch);
    setShowDropdown(false);
  };

  const openAddModal = () => {
    setBatchToEdit(null);
    setShowAddUpdateModal(true);
    setShowDropdown(false);
  };

  const openEditModal = (batch) => {
    setBatchToEdit(batch);
    setShowAddUpdateModal(true);
    setShowDropdown(false);
  };

  const openDeleteModal = (batch) => {
    setBatchToDelete(batch);
    setShowDeleteModal(true);
    setShowDropdown(false);
  };

  return (
    <div className="p-6 md:p-8">
      {/* Header: Batch Dropdown + Duration Button */}
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <div className="relative inline-block">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 bg-[#0B1C2D] text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition"
          >
            {selectedBatch ? selectedBatch.name : "Select Batch"}
            <ChevronDown className={`w-4 h-4 transition ${showDropdown ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 z-10"
              >
                <div className="max-h-80 overflow-y-auto">
                  {batches.map((batch) => (
                    <div
                      key={batch._id}
                      onClick={() => handleBatchSelect(batch)}
                      className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 cursor-pointer transition"
                    >
                      <span className="font-medium text-gray-800">{batch.name}</span>
                      <div className="flex gap-2">
                        <button onClick={(e) => { e.stopPropagation(); openEditModal(batch); }}>
                          <Edit className="w-4 h-4 text-blue-600" />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); openDeleteModal(batch); }}>
                          <Trash className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={openAddModal}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 border-t border-gray-100 hover:bg-gray-50 font-medium text-[#0B1C2D]"
                >
                  <Plus className="w-4 h-4" />
                  Add New Batch
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Duration Button */}
<button
  onClick={() => setShowDurationModal(true)}
  className="flex items-center gap-3 bg-gray-800 hover:bg-gray-900 text-white px-6 py-3.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition"
>
  <Clock className="w-5 h-5" />
  {duration !== null ? `Duration: ${duration} min` : "Set Duration"}
</button>
      </div>

      {/* Batch Info */}
      {selectedBatch && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between flex-wrap gap-4 mb-8"
        >
          <div className="flex items-center gap-6 flex-wrap">
            <h2 className="text-xl font-bold text-gray-900">{selectedBatch.name}</h2>
            <span className="text-gray-600">
              {new Date(selectedBatch.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-2">
              {selectedBatch.isActive ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-green-600 font-medium">Active</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-red-600" />
                  <span className="text-red-600 font-medium">Inactive</span>
                </>
              )}
            </span>
          </div>

          <button
            onClick={() => {
              setQuestionToEdit(null);
              setShowAddQuestionModal(true);
            }}
            className="bg-[#0B1C2D] text-white px-5 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-[#0B1C2D]/90 transition shadow"
          >
            <Plus className="w-4 h-4" />
            Add Question
          </button>
        </motion.div>
      )}

      {/* Questions Filter & List */}
      {selectedBatch && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex gap-3">
              <button onClick={() => setFilter("all")} className={`px-5 py-2 rounded-xl font-medium transition ${filter === "all" ? "bg-[#0B1C2D] text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>
                All ({counts.all})
              </button>
              <button onClick={() => setFilter("active")} className={`px-5 py-2 rounded-xl font-medium transition ${filter === "active" ? "bg-[#0B1C2D] text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>
                Active ({counts.active})
              </button>
              <button onClick={() => setFilter("inactive")} className={`px-5 py-2 rounded-xl font-medium transition ${filter === "inactive" ? "bg-[#0B1C2D] text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>
                Inactive ({counts.inactive})
              </button>
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <p className="text-center text-gray-500 py-12">No questions found</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredQuestions.map((question, index) => (
                <div key={question._id} className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition relative">
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button onClick={() => { setQuestionToEdit(question); setShowAddQuestionModal(true); }} className="text-blue-600 hover:text-blue-800">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => { setQuestionToDelete(question); setShowDeleteQuestionModal(true); }} className="text-red-600 hover:text-red-800">
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-base font-semibold mb-4 pr-12">
                    <span className="text-[#0B1C2D] font-bold">Q{index + 1}:</span> {question.question}
                  </h3>

                  <div className="space-y-2">
                    {question.options.map((opt, idx) => {
                      const labels = ["A", "B", "C", "D"];
                      const isCorrect = opt.trim() === question.correctAnswer.trim();
                      return (
                        <div key={idx} className={`px-3 py-2 rounded-lg text-sm border ${isCorrect ? "bg-green-100 border-green-500 text-green-800 font-medium" : "border-gray-300 bg-gray-50"}`}>
                          <span className="font-medium mr-2">{labels[idx]}.</span>
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 text-right">
                    {question.isActive ? (
                      <span className="text-green-600 bg-green-100 py-1 px-2 rounded-2xl text-sm font-medium">Active</span>
                    ) : (
                      <span className="text-red-600 bg-red-100 py-1 px-2 rounded-2xl text-sm font-medium">Inactive</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Modals */}
      <AddUpdateBatchModal
        isOpen={showAddUpdateModal}
        onClose={() => setShowAddUpdateModal(false)}
        batchToEdit={batchToEdit}
        refreshBatches={fetchBatches}
      />

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        batchToDelete={batchToDelete}
        refreshBatches={fetchBatches}
      />

      <AddUpdateQuestionModal
        isOpen={showAddQuestionModal}
        onClose={() => setShowAddQuestionModal(false)}
        questionToEdit={questionToEdit}
        batchId={selectedBatch?._id}
        refreshQuestions={fetchQuestions}
      />

      <DeleteQuestionModal
        isOpen={showDeleteQuestionModal}
        onClose={() => setShowDeleteQuestionModal(false)}
        questionId={questionToDelete?._id}
        questionText={questionToDelete?.question}
        refreshQuestions={fetchQuestions}
      />

<DurationModal
  isOpen={showDurationModal}
  onClose={() => setShowDurationModal(false)}
  currentDuration={duration}
  onSuccess={fetchDuration} // <-- yeh call hoga save ke baad
/>
    </div>
  );
}
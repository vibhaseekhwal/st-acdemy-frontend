import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { Loader2, Plus, Edit, Calendar, IndianRupee, ToggleLeft, ToggleRight, ChevronDown, Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import { getAllBatches } from "../../../../../apiRoutes/batcheAndQuestionRoutes";
import { upsertResultConfig, getResultByBatch, getBatchResult } from "../../../../../apiRoutes/resultRoutes";

const ITEMS_PER_PAGE = 10;

const ResultData = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [resultConfig, setResultConfig] = useState(null);
  const [resultLoading, setResultLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [updating, setUpdating] = useState(false);

  const [formData, setFormData] = useState({
    resultDate: "",
    fees: "",
    isResultLive: false,
  });

  // Table Data & Pagination
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [tableLoading, setTableLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [interviewFilter, setInterviewFilter] = useState("ALL");
  const [clearFilter, setClearFilter] = useState("ALL");
  const [trainingFilter, setTrainingFilter] = useState("ALL");

  // Correct Answers Range Modal
  const [showRangeModal, setShowRangeModal] = useState(false);
  const [minCorrect, setMinCorrect] = useState("");
  const [maxCorrect, setMaxCorrect] = useState("");
  const [appliedRange, setAppliedRange] = useState(null);

  // Fetch batches
  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const res = await getAllBatches();
        setBatches(res || []);
        if (res?.length > 0) setSelectedBatchId(res[0]._id);
      } catch (err) {
        toast.error("Failed to load batches");
      }
    };
    fetchBatches();
  }, []);

  // Fetch Result Config
  useEffect(() => {
    const fetchConfig = async () => {
      if (!selectedBatchId) {
        setResultConfig(null);
        return;
      }
      setResultLoading(true);
      try {
        const res = await getResultByBatch(selectedBatchId);
        setResultConfig(res || null);
        if (res) {
          setFormData({
            resultDate: res.resultDate ? new Date(res.resultDate).toISOString().split("T")[0] : "",
            fees: res.fees || "",
            isResultLive: res.isResultLive || false,
          });
        }
      } catch (err) {
        setResultConfig(null);
      } finally {
        setResultLoading(false);
      }
    };
    fetchConfig();
  }, [selectedBatchId]);

  // Fetch Batch Results
  useEffect(() => {
    const fetchResults = async () => {
      if (!selectedBatchId) {
        setResults([]);
        setFilteredResults([]);
        setCurrentPage(1);
        return;
      }
      setTableLoading(true);
      try {
        const res = await getBatchResult(selectedBatchId);
        const data = res.results || [];
        setResults(data);
        setFilteredResults(data);
        setCurrentPage(1); // Reset page on new batch
      } catch (err) {
        toast.error("Failed to load results");
        setResults([]);
        setFilteredResults([]);
      } finally {
        setTableLoading(false);
      }
    };
    fetchResults();
  }, [selectedBatchId]);

  // Apply Filters
  useEffect(() => {
    let filtered = [...results];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(item => {
        const u = item.user || {};
        return (
          (u.name?.toLowerCase() || "").includes(q) ||
          (u.email?.toLowerCase() || "").includes(q) ||
          (u.phone?.toLowerCase() || "").includes(q) ||
          (u.applicationId?.toLowerCase() || "").includes(q)
        );
      });
    }

    if (interviewFilter !== "ALL") {
      filtered = filtered.filter(item => item.interview?.status === interviewFilter);
    }

    if (clearFilter !== "ALL") {
      filtered = filtered.filter(item => item.interview?.clearStatus === clearFilter);
    }

    if (trainingFilter !== "ALL") {
      filtered = filtered.filter(item => item.training?.status === trainingFilter);
    }

    if (appliedRange) {
      const { min, max } = appliedRange;
      filtered = filtered.filter(item => {
        const correct = item.exam?.correctAnswers || 0;
        return correct >= (min || 0) && (max ? correct <= max : true);
      });
    }

    setFilteredResults(filtered);
    setCurrentPage(1); // Reset to page 1 on filter change
  }, [results, searchQuery, interviewFilter, clearFilter, trainingFilter, appliedRange]);

  // Pagination logic
  const totalItems = filteredResults.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentPageResults = filteredResults.slice(startIndex, endIndex);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);
    let start = Math.max(2, currentPage - 1);
    let end = Math.min(totalPages - 1, currentPage + 1);

    if (start > 2) pages.push("...");
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push("...");
    pages.push(totalPages);

    return pages;
  };

  const pageNumbers = getPageNumbers();

  // Modal handlers
  const openModal = () => setShowModal(true);

  const handleSave = async () => {
    if (!selectedBatchId || !formData.resultDate || !formData.fees) {
      toast.error("Fill all required fields");
      return;
    }

    setUpdating(true);
    try {
      const payload = {
        batchId: selectedBatchId,
        resultDate: formData.resultDate,
        fees: Number(formData.fees),
        isResultLive: formData.isResultLive,
      };
      await upsertResultConfig(payload);
      toast.success(resultConfig ? "Updated!" : "Added!");

      const res = await getResultByBatch(selectedBatchId);
      setResultConfig(res || null);
      setShowModal(false);
    } catch (err) {
      toast.error("Failed to save config");
    } finally {
      setUpdating(false);
    }
  };

  // Range Modal handlers
  const applyCorrectRange = () => {
    if (minCorrect === "" && maxCorrect === "") {
      setAppliedRange(null);
    } else {
      setAppliedRange({
        min: minCorrect ? Number(minCorrect) : 0,
        max: maxCorrect ? Number(maxCorrect) : null,
      });
    }
    setShowRangeModal(false);
  };

  const clearRange = () => {
    setMinCorrect("");
    setMaxCorrect("");
    setAppliedRange(null);
    setShowRangeModal(false);
  };

  const selectedBatch = batches.find(b => b._id === selectedBatchId);

  return (
    <div className="min-h-screen bg-gray-50 p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#0B1C2D] mb-10">
          Result Data & Configuration
        </h1>

        {/* Batch Selector */}
        <div className="mb-10">
          <label className="block text-lg font-medium text-gray-700 mb-3">Select Batch</label>
          <div className="relative group max-w-md">
            <select
              value={selectedBatchId}
              onChange={(e) => setSelectedBatchId(e.target.value)}
              className="w-full appearance-none bg-white border-2 border-gray-300 rounded-xl px-5 py-4 pr-12 text-lg focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 shadow-sm hover:border-[#0B1C2D]/70 group-hover:shadow-md"
            >
              <option value="">-- Select Batch --</option>
              {batches.map(batch => (
                <option key={batch._id} value={batch._id}>
                  {batch.name} ({new Date(batch.startDate).toLocaleDateString()})
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-600 pointer-events-none transition-transform group-hover:scale-110" />
          </div>
        </div>

        {/* Result Config Card */}
        {selectedBatchId && (
          <div className="mb-12 bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-[#0B1C2D]">
                {selectedBatch?.name} - Result Configuration
              </h2>
              {resultConfig && (
                <button onClick={openModal} className="p-3 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition">
                  <Edit className="w-6 h-6" />
                </button>
              )}
            </div>

            {resultLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-10 h-10 animate-spin text-[#0B1C2D]" />
              </div>
            ) : resultConfig ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Result Date</p>
                  <p className="text-2xl font-bold flex items-center">
                    <Calendar className="w-6 h-6 mr-2 text-gray-700" />
                    {new Date(resultConfig.resultDate).toLocaleDateString()}
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Fees</p>
                  <p className="text-2xl font-bold flex items-center">
                    <IndianRupee className="w-6 h-6 mr-2 text-gray-700" />
                    {resultConfig.fees}
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl flex flex-col justify-center">
                  <p className="text-sm text-gray-600 mb-1">Result Live</p>
                  <div className="text-2xl font-bold flex items-center gap-3">
                    {resultConfig.isResultLive ? (
                      <>
                        <ToggleRight className="w-10 h-10 text-green-600" />
                        <span className="text-green-700">Live</span>
                      </>
                    ) : (
                      <>
                        <ToggleLeft className="w-10 h-10 text-red-400" />
                        <span className="text-red-600">Not Live</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-xl">
                <p className="text-xl text-gray-600 mb-6">No result configuration set yet</p>
                <button
                  onClick={openModal}
                  className="px-8 py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition shadow-lg flex items-center gap-3 mx-auto"
                >
                  <Plus className="w-6 h-6" /> Add Config
                </button>
              </div>
            )}
          </div>
        )}

        {/* Results Table Section */}
        {selectedBatchId && (
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-[#0B1C2D] mb-6">Batch Results</h2>

            {/* Filters */}
            <div className="mb-8">
              <div className="flex flex-col gap-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by Name, Email, Phone, App ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B1C2D]/30"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-5">
                  <div className="relative group">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Interview Schedule Status</label>
                    <select value={interviewFilter} onChange={e => setInterviewFilter(e.target.value)} className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 pr-10">
                      <option value="ALL">All</option>
                      <option value="PROCESSING">PROCESSING</option>
                      <option value="SCHEDULED">SCHEDULED</option>
                      <option value="NOT_SCHEDULED">NOT_SCHEDULED</option>
                    </select>
                  </div>

                  <div className="relative group">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Interview Clear Status</label>
                    <select value={clearFilter} onChange={e => setClearFilter(e.target.value)} className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 pr-10">
                      <option value="ALL">All</option>
                      <option value="PENDING">PENDING</option>
                      <option value="CLEARED">CLEARED</option>
                      <option value="NOT_CLEARED">NOT_CLEARED</option>
                    </select>
                  </div>

                  <div className="relative group">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Training Status</label>
                    <select value={trainingFilter} onChange={e => setTrainingFilter(e.target.value)} className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 pr-10">
                      <option value="ALL">All</option>
                      <option value="SELECTED">SELECTED</option>
                      <option value="NOT_SELECTED">NOT_SELECTED</option>
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Filter by Correct Answers</label>
                    <button
                      onClick={() => setShowRangeModal(true)}
                      className="w-full py-3 px-4 bg-gray-100 border border-gray-300 rounded-xl text-left hover:bg-gray-200 transition flex items-center justify-between"
                    >
                      <span>{appliedRange ? `${appliedRange.min || 0}${appliedRange.max ? `-${appliedRange.max}` : '+'}` : "All"}</span>
                      <ChevronDown className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>


            {/* Table */}
            {tableLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-10 h-10 animate-spin text-[#0B1C2D]" />
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="text-center py-16 text-gray-500">No results found</div>
            ) : (
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left min-w-[2000px]">
                  <thead className="bg-[#0B1C2D] text-white">
                    <tr>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Phone</th>
                      <th className="px-6 py-4">App ID</th>
                      <th className="px-6 py-4">Total Q</th>
                      <th className="px-6 py-4">Attempted</th>
                      <th className="px-6 py-4">Correct</th>
                      <th className="px-6 py-4">Pass</th>
                      <th className="px-6 py-4">Interview Schedule</th>
                      <th className="px-6 py-4">Interview Clear</th>
                      <th className="px-6 py-4">Training Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentPageResults.map((item, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4">{item.user?.name || "N/A"}</td>
                        <td className="px-6 py-4">{item.user?.email || "N/A"}</td>
                        <td className="px-6 py-4">{item.user?.phone || "N/A"}</td>
                        <td className="px-6 py-4 font-medium">{item.user?.applicationId || "N/A"}</td>
                        <td className="px-6 py-4">{item.exam?.totalQuestions || 0}</td>
                        <td className="px-6 py-4">{item.exam?.attemptedQuestions || 0}</td>
                        <td className="px-6 py-4">{item.exam?.correctAnswers || 0}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${item.exam?.isPass ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                            {item.exam?.isPass ? "Yes" : "No"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            item.interview?.status === "SCHEDULED" ? "bg-green-100 text-green-800" :
                            item.interview?.status === "PROCESSING" ? "bg-orange-100 text-orange-800" : "bg-red-100 text-red-800"
                          }`}>
                            {item.interview?.status || "N/A"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            item.interview?.clearStatus === "CLEARED" ? "bg-green-100 text-green-800" :
                            item.interview?.clearStatus === "NOT_CLEARED" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                          }`}>
                            {item.interview?.clearStatus || "PENDING"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${item.training?.status === "SELECTED" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                            {item.training?.status || "NOT_SELECTED"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

                    {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-600">
                  Showing {startIndex + 1}–{Math.min(endIndex, totalItems)} of {totalItems}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  {pageNumbers.map((page, idx) => (
                    <button
                      key={idx}
                      onClick={() => typeof page === "number" && goToPage(page)}
                      className={`px-3 py-2 rounded-lg min-w-[36px] text-center text-sm font-medium ${
                        page === currentPage
                          ? "bg-[#0B1C2D] text-white"
                          : page === "..."
                          ? "cursor-default text-gray-500"
                          : "border hover:bg-gray-100"
                      }`}
                      disabled={page === "..."}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}


        {/* Config Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative"
            >
              <button
                onClick={() => setShowModal(false)}
                disabled={updating}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 disabled:opacity-50"
              >
                <X className="w-6 h-6" />
              </button>

              <h2 className="text-2xl font-bold text-[#0B1C2D] mb-8 text-center">
                {resultConfig ? "Update Result Config" : "Add Result Config"}
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Result Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.resultDate}
                    onChange={(e) => setFormData({ ...formData, resultDate: e.target.value })}
                    disabled={updating}
                    className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 disabled:opacity-70 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fees (₹) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
                    <input
                      type="number"
                      value={formData.fees}
                      onChange={(e) => setFormData({ ...formData, fees: e.target.value })}
                      disabled={updating}
                      className="w-full pl-10 border-2 border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 disabled:opacity-70 transition-all"
                      min="0"
                      step="1"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Make Result Live Now
                    </label>
                    <p className="text-xs text-gray-500 mt-1">
                      {formData.isResultLive 
                        ? "Students can view their results" 
                        : "Results are hidden from students"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isResultLive: !formData.isResultLive })}
                    disabled={updating}
                    className="focus:outline-none disabled:opacity-50"
                  >
                    {formData.isResultLive ? (
                      <ToggleRight className="w-14 h-8 text-green-600" />
                    ) : (
                      <ToggleLeft className="w-14 h-8 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex gap-4 mt-10">
                <button
                  onClick={() => setShowModal(false)}
                  disabled={updating}
                  className="flex-1 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSave}
                  disabled={updating}
                  className="flex-1 bg-[#0B1C2D] text-white py-4 rounded-xl font-bold hover:bg-[#0B1C2D]/90 transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {updating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    resultConfig ? "Update Config" : "Add Config"
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Correct Answers Range Modal */}
        {showRangeModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#0B1C2D]">Filter by Correct Answers</h2>
                <button onClick={() => setShowRangeModal(false)}>
                  <X className="w-6 h-6 text-gray-600 hover:text-gray-800" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Min Correct</label>
                    <input
                      type="number"
                      value={minCorrect}
                      onChange={(e) => setMinCorrect(e.target.value)}
                      min="0"
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#0B1C2D]"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Max Correct</label>
                    <input
                      type="number"
                      value={maxCorrect}
                      onChange={(e) => setMaxCorrect(e.target.value)}
                      min={minCorrect || 0}
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#0B1C2D]"
                      placeholder="Any"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={clearRange}
                    className="flex-1 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50"
                  >
                    Clear Filter
                  </button>
                  <button
                    onClick={applyCorrectRange}
                    className="flex-1 bg-[#0B1C2D] text-white py-4 rounded-xl font-bold hover:bg-[#0B1C2D]/90"
                  >
                    Apply Range
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultData;
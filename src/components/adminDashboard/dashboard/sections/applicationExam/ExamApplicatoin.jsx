import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { ChevronDown, Loader2, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { getAllBatches } from "../../../../../apiRoutes/batcheAndQuestionRoutes";
import { updateInterview, getBatchSubmissions, updateInterviewStatus } from "../../../../../apiRoutes/examSubmitRoutes";

const ITEMS_PER_PAGE = 10;

const ExamApplicatoin = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [applications, setApplications] = useState([]);
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedApp, setSelectedApp] = useState(null);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [showAnswerSheetModal, setShowAnswerSheetModal] = useState(false);
  const [showClearStatusModal, setShowClearStatusModal] = useState(false);

  const [updatingInterview, setUpdatingInterview] = useState(false);
  const [updatingClearStatus, setUpdatingClearStatus] = useState(false);

  const [currentClearStatus, setCurrentClearStatus] = useState("PENDING");

  const [currentPage, setCurrentPage] = useState(1);

  const [formData, setFormData] = useState({
    status: "PROCESSING",
    date: "",
    time: "",
    link: "",
  });

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [interviewFilter, setInterviewFilter] = useState("ALL");
  const [clearFilter, setClearFilter] = useState("ALL");
  const [appStatusFilter, setAppStatusFilter] = useState("ALL");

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

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedBatchId]);

  // Fetch submissions
  const fetchSubmissions = async () => {
    if (!selectedBatchId) {
      setApplications([]);
      setFilteredApplications([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await getBatchSubmissions(selectedBatchId);
      setApplications(res || []);
      setFilteredApplications(res || []);
    } catch (err) {
      toast.error("Failed to load submissions");
      setApplications([]);
      setFilteredApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, [selectedBatchId]);

  // Apply all filters
  useEffect(() => {
    let result = [...applications];

    // Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(app => {
        const user = app.user || {};
        return (
          (user.name?.toLowerCase() || "").includes(query) ||
          (user.email?.toLowerCase() || "").includes(query) ||
          (user.phone?.toLowerCase() || "").includes(query) ||
          (app.applicationId?.toLowerCase() || "").includes(query)
        );
      });
    }

    // Interview Status
    if (interviewFilter !== "ALL") {
      result = result.filter(app => (app.interview?.status || "NOT_SCHEDULED") === interviewFilter);
    }

    // Clear Status
    if (clearFilter !== "ALL") {
      result = result.filter(app => (app.interview?.clearStatus || "PENDING") === clearFilter);
    }

    // Application Status
    if (appStatusFilter !== "ALL") {
      result = result.filter(app => (app.user?.applicationStatus || "APPLIED") === appStatusFilter);
    }

    setFilteredApplications(result);
    setCurrentPage(1);
  }, [applications, searchQuery, interviewFilter, clearFilter, appStatusFilter]);

  // Pagination
  const totalItems = filteredApplications.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentApplications = filteredApplications.slice(startIndex, endIndex);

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

  // Modals handlers
  const openClearStatusModal = (app) => {
    setSelectedApp(app);
    setCurrentClearStatus(app.interview?.clearStatus || "PENDING");
    setShowClearStatusModal(true);
  };

  const handleUpdateClearStatus = async () => {
    if (!selectedApp) return;

    setUpdatingClearStatus(true);
    try {
      await updateInterviewStatus(selectedApp._id, { clearStatus: currentClearStatus });
      toast.success("Clear Status updated!");
      await fetchSubmissions();
      setShowClearStatusModal(false);
    } catch (err) {
      toast.error("Failed to update clear status");
    } finally {
      setUpdatingClearStatus(false);
    }
  };

  const handleUpdateInterview = async () => {
    if (!selectedApp) return;

    setUpdatingInterview(true);
    try {
      await updateInterview(selectedApp._id, formData);
      toast.success("Interview updated successfully!");
      await fetchSubmissions();
      setShowInterviewModal(false);
    } catch (err) {
      toast.error("Failed to update interview");
    } finally {
      setUpdatingInterview(false);
    }
  };

  const openInterviewModal = (app) => {
    setSelectedApp(app);
    setFormData({
      status: app.interview?.status || "PROCESSING",
      date: app.interview?.date ? new Date(app.interview.date).toISOString().split("T")[0] : "",
      time: app.interview?.time || "",
      link: app.interview?.link || "",
    });
    setShowInterviewModal(true);
  };

  const openAnswerSheetModal = (app) => {
    setSelectedApp(app);
    setShowAnswerSheetModal(true);
  };

  const selectedBatch = batches.find(b => b._id === selectedBatchId);

  return (
    <div className="min-h-screen bg-gray-50 p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-[#0B1C2D]">
            Exam Application & Interview Management
          </h1>

          <div className="w-full sm:w-96">
            <label className="block text-lg font-medium text-gray-700 mb-2">Select Batch</label>
            <div className="relative group">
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
        </div>

        {/* Batch Info */}
        {selectedBatch && (
          <div className="mb-8 bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold text-[#0B1C2D]">{selectedBatch.name}</h2>
            <p className="text-gray-600">Start Date: {new Date(selectedBatch.startDate).toLocaleDateString()}</p>
          </div>
        )}

{/* Modern Filter Bar - Desktop: Search upar full width, Dropdowns neeche */}
{!loading && applications.length > 0 && (
  <div className="mb-8 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
    <div className="space-y-6">
      {/* Search - Full width on all screens, but looks better on top in desktop */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search by Name, Email, Phone, App ID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B1C2D]/30 focus:border-[#0B1C2D] transition-all shadow-sm"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
      </div>

      {/* Dropdowns - 1 column on mobile, 3 columns on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Interview Status */}
        <div className="relative group">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Interview Schedule Status</label>
          <div className="relative">
            <select
              value={interviewFilter}
              onChange={(e) => setInterviewFilter(e.target.value)}
              className="w-full appearance-none bg-white border-2 border-gray-300 rounded-xl px-5 py-3.5 pr-12 text-gray-700 focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 transition-all shadow-sm hover:border-[#0B1C2D]/70 group-hover:shadow-md"
            >
              <option value="ALL">All Interview</option>
              <option value="PROCESSING">PROCESSING</option>
              <option value="SCHEDULED">SCHEDULED</option>
              <option value="NOT_SCHEDULED">NOT_SCHEDULED</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none transition-transform group-hover:scale-110" />
          </div>
        </div>

        {/* Clear Status */}
        <div className="relative group">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Interview Clear Status</label>
          <div className="relative">
            <select
              value={clearFilter}
              onChange={(e) => setClearFilter(e.target.value)}
              className="w-full appearance-none bg-white border-2 border-gray-300 rounded-xl px-5 py-3.5 pr-12 text-gray-700 focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 transition-all shadow-sm hover:border-[#0B1C2D]/70 group-hover:shadow-md"
            >
              <option value="ALL">All Clear</option>
              <option value="PENDING">PENDING</option>
              <option value="CLEARED">CLEARED</option>
              <option value="NOT_CLEARED">NOT_CLEARED</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none transition-transform group-hover:scale-110" />
          </div>
        </div>

        {/* Application Status */}
        <div className="relative group">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Application Status</label>
          <div className="relative">
            <select
              value={appStatusFilter}
              onChange={(e) => setAppStatusFilter(e.target.value)}
              className="w-full appearance-none bg-white border-2 border-gray-300 rounded-xl px-5 py-3.5 pr-12 text-gray-700 focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 transition-all shadow-sm hover:border-[#0B1C2D]/70 group-hover:shadow-md"
            >
              <option value="ALL">All Application</option>
              <option value="APPLIED">APPLIED</option>
              <option value="EXAM">EXAM</option>
              <option value="INTERVIEW">INTERVIEW</option>
              <option value="SELECTED">SELECTED</option>
              <option value="REJECTED">REJECTED</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none transition-transform group-hover:scale-110" />
          </div>
        </div>
      </div>
    </div>
  </div>
)}

        {/* Table & Pagination (same as before - just replace this part if needed) */}
         {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-[#0B1C2D]" />
            <span className="ml-4 text-xl text-gray-600">Loading submissions...</span>
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-xl bg-white rounded-2xl shadow">
            No applications found for this batch.
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left min-w-[2000px]">
                  <thead className="bg-[#0B1C2D] text-white">
                    <tr>
                      <th className="px-6 py-5">App ID</th>
                      <th className="px-6 py-5">Name</th>
                      <th className="px-6 py-5">Email</th>
                      <th className="px-6 py-5">Phone</th>
                      <th className="px-6 py-5">Application Status</th>
                      <th className="px-6 py-5">Interview Schedule Status</th>
                      <th className="px-6 py-5">Interview Clear Status</th>
                      <th className="px-6 py-5">Action Buttons</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentApplications.map(app => (
                      <tr key={app._id} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-5 font-medium">{app.applicationId}</td>
                        <td className="px-6 py-5">{app.user?.name || "N/A"}</td>
                        <td className="px-6 py-5">{app.user?.email || "N/A"}</td>
                        <td className="px-6 py-5">{app.user?.phone || "N/A"}</td>
                        <td className="px-6 py-5">
                          <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                            app.user?.applicationStatus === "SELECTED" ? "bg-green-100 text-green-800" :
                            app.user?.applicationStatus === "INTERVIEW" ? "bg-blue-100 text-blue-800" :
                            app.user?.applicationStatus === "EXAM" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"
                          }`}>
                            {app.user?.applicationStatus || "N/A"}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                            app.interview?.status === "SCHEDULED" ? "bg-green-100 text-green-800" :
                            app.interview?.status === "PROCESSING" ? "bg-orange-100 text-orange-800" :
                            "bg-red-100 text-red-800"
                          }`}>
                            {app.interview?.status || "NOT_SCHEDULED"}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                            app.interview?.clearStatus === "CLEARED" ? "bg-green-100 text-green-800" :
                            app.interview?.clearStatus === "NOT_CLEARED" ? "bg-red-100 text-red-800" :
                            "bg-yellow-100 text-yellow-800"
                          }`}>
                            {app.interview?.clearStatus || "PENDING"}
                          </span>
                        </td>
                        <td className="px-6 py-5 flex flex-col sm:flex-row gap-2">
                          <button
                            onClick={() => openInterviewModal(app)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                          >
                            Interview Schedule
                          </button>
                          <button
                            onClick={() => openClearStatusModal(app)}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                          >
                            Interview Clear
                          </button>
                          <button
                            onClick={() => openAnswerSheetModal(app)}
                            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm"
                          >
                            Answer Sheet
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-600">
                  Showing {startIndex + 1}–{Math.min(endIndex, totalItems)} of {totalItems}
                </div>

                <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border disabled:opacity-50 hover:bg-gray-100"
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
                    className="p-2 rounded-lg border disabled:opacity-50 hover:bg-gray-100"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Clear Status Modal */}
        {showClearStatusModal && selectedApp && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
            >
              <h2 className="text-2xl font-bold text-[#0B1C2D] mb-6">Update Clear Status</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Clear Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={currentClearStatus}
                    onChange={(e) => setCurrentClearStatus(e.target.value)}
                    disabled={updatingClearStatus}
                    className="w-full border-2 border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:border-[#0B1C2D] disabled:opacity-70 shadow-sm"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="CLEARED">CLEARED</option>
                    <option value="NOT_CLEARED">NOT_CLEARED</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setShowClearStatusModal(false)}
                  disabled={updatingClearStatus}
                  className="flex-1 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateClearStatus}
                  disabled={updatingClearStatus}
                  className="flex-1 bg-[#0B1C2D] text-white py-4 rounded-xl font-bold hover:bg-[#0B1C2D]/90 transition flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {updatingClearStatus ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    "Update Status"
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}

      {/* Interview Schedule/Update Modal */}
{showInterviewModal && selectedApp && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8"
    >
      <h2 className="text-2xl font-bold text-[#0B1C2D] mb-6">
        {selectedApp.interview?.status === "SCHEDULED" ? "Update" : "Schedule"} Interview
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.status}
            onChange={e => setFormData({ ...formData, status: e.target.value })}
            disabled={updatingInterview} // ← Disable during loading
            className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#0B1C2D] disabled:opacity-70"
            required
          >
            <option value="PROCESSING">PROCESSING</option>
            <option value="SCHEDULED">SCHEDULED</option>
            <option value="NOT_SCHEDULED">NOT_SCHEDULED</option>
          </select>
        </div>

        {formData.status === "SCHEDULED" && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={e => setFormData({ ...formData, date: e.target.value })}
                disabled={updatingInterview} // ← Disable during loading
                className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#0B1C2D] disabled:opacity-70"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                value={formData.time}
                onChange={e => setFormData({ ...formData, time: e.target.value })}
                disabled={updatingInterview} // ← Disable during loading
                className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#0B1C2D] disabled:opacity-70"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meeting Link (Google Meet / Zoom)
              </label>
              <input
                type="url"
                value={formData.link}
                onChange={e => setFormData({ ...formData, link: e.target.value })}
                disabled={updatingInterview} // ← Disable during loading
                placeholder="https://meet.google.com/..."
                className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#0B1C2D] disabled:opacity-70"
              />
            </div>
          </>
        )}
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={() => setShowInterviewModal(false)}
          disabled={updatingInterview} // ← Cancel bhi disable during loading
          className="flex-1 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancel
        </button>

        <button
          onClick={handleUpdateInterview}
          disabled={updatingInterview} // ← Main loading control
          className="flex-1 bg-[#0B1C2D] text-white py-4 rounded-xl font-bold hover:bg-[#0B1C2D]/90 transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {updatingInterview ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Updating...
            </>
          ) : (
            formData.status === "SCHEDULED" ? "Update Interview" : "Schedule Interview"
          )}
        </button>
      </div>
    </motion.div>
  </div>
)}

      {/* Answer Sheet Modal */}
      {showAnswerSheetModal && selectedApp && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4  overflow-y-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-5xl max-h-[90vh] custom-scrollbar overflow-y-auto w-full p-6 sm:p-10 my-8"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1C2D]">
                Answer Sheet - {selectedApp.applicationId}
              </h2>
              <button
                onClick={() => setShowAnswerSheetModal(false)}
                className="text-gray-600 hover:text-gray-800 text-2xl"
              >
                ✕
              </button>
            </div>

            {/* Score Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10 bg-gray-50 p-6 rounded-xl">
              <div className="text-center">
                <p className="text-sm text-gray-600">Total Questions</p>
                <p className="text-3xl font-bold">{selectedApp.score?.totalQuestions || 0}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Attempted</p>
                <p className="text-3xl font-bold">{selectedApp.score?.attemptedQuestions || 0}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Correct</p>
                <p className="text-3xl font-bold text-green-600">{selectedApp.score?.correctAnswers || 0}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Percentage</p>
                <p className="text-3xl font-bold">
                  {selectedApp.score?.totalQuestions > 0
                    ? Math.round((selectedApp.score.correctAnswers / selectedApp.score.totalQuestions) * 100)
                    : 0}%
                </p>
              </div>
            </div>

            {/* Answer Sheet */}
            <div className="space-y-8 max-h-[60vh] custom-scrollbar overflow-y-auto pr-2">
              {selectedApp.answerSheet?.map((item, idx) => (
                <div
                  key={item._id}
                  className={`p-6 rounded-xl border-2 shadow-sm ${
                    item.isCorrect ? "border-green-500 bg-green-50/50" : "border-red-500 bg-red-50/50"
                  }`}
                >
                  <div className="flex items-start gap-6">
                    <span className="font-bold text-2xl text-gray-700 min-w-[40px]">
                      Q{idx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-lg font-medium text-gray-800 mb-4">{item.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-gray-700">Correct Answer:</p>
                          <p className="text-base text-green-700 font-medium">{item.correctAnswer}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700">Student Answer:</p>
                          <p className={`text-base font-medium ${item.isCorrect ? "text-green-700" : "text-red-700"}`}>
                            {item.userAnswer || "Not attempted"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-right">
              <button
                onClick={() => setShowAnswerSheetModal(false)}
                className="px-10 py-4 bg-[#0B1C2D] text-white rounded-xl font-bold hover:bg-[#0B1C2D]/90 transition shadow-lg"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}

      </div>
    </div>
  );
};

export default ExamApplicatoin;
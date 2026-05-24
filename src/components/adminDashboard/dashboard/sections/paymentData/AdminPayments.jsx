import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  Loader2,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { getPaymentInfo } from "../../../../../apiRoutes/paymentRoutes"; // adjust path

const ITEMS_PER_PAGE = 10;

const AdminPayments = () => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [appStatusFilter, setAppStatusFilter] = useState("ALL");
  const [feesStatusFilter, setFeesStatusFilter] = useState("ALL");
  const [interviewStatusFilter, setInterviewStatusFilter] = useState("ALL");
  const [clearStatusFilter, setClearStatusFilter] = useState("ALL");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch payments
  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      try {
        const data = await getPaymentInfo();
        setPayments(data || []);
        setFilteredPayments(data || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load payment data");
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  // Apply filters & search
  useEffect(() => {
    let result = [...payments];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((p) => {
        const user = p.user || {};
        const batch = p.batch || {};
        return (
          user._id?.toLowerCase().includes(q) ||
          user.name?.toLowerCase().includes(q) ||
          user.email?.toLowerCase().includes(q) ||
          user.phone?.toLowerCase().includes(q) ||
          batch._id?.toLowerCase().includes(q) ||
          batch.name?.toLowerCase().includes(q)
        );
      });
    }

    // Application Status
    if (appStatusFilter !== "ALL") {
      result = result.filter((p) => p.user?.applicationStatus === appStatusFilter);
    }

    // Fees Status
    if (feesStatusFilter !== "ALL") {
      result = result.filter((p) => p.status === feesStatusFilter);
    }

    // Interview Status
    if (interviewStatusFilter !== "ALL") {
      result = result.filter((p) => p.interview?.status === interviewStatusFilter);
    }

    // Clear Status
    if (clearStatusFilter !== "ALL") {
      result = result.filter((p) => p.interview?.clearStatus === clearStatusFilter);
    }

    setFilteredPayments(result);
    setCurrentPage(1);
  }, [
    payments,
    searchQuery,
    appStatusFilter,
    feesStatusFilter,
    interviewStatusFilter,
    clearStatusFilter,
  ]);

  // Pagination
  const totalItems = filteredPayments.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
  const currentItems = filteredPayments.slice(startIndex, endIndex);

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
    let start = Math.max(2, currentPage - 2);
    let end = Math.min(totalPages - 1, currentPage + 2);

    if (start > 2) pages.push("...");
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push("...");
    pages.push(totalPages);

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1C2D]">
            Admin Payment Management
          </h1>
          <p className="text-gray-600 mt-2">View and filter all training payments</p>
        </motion.div>

        {/* Filter Bar - Responsive */}
        <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 mb-8 border border-gray-100">
          <div className="space-y-5 sm:space-y-6">
            {/* Search - Full width always */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search by User ID, Name, Email, Phone, Batch ID/Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B1C2D]/30 focus:border-[#0B1C2D] transition-all shadow-sm text-base"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            </div>

            {/* Dropdowns - 1 column mobile, 2-3-4 columns bigger screens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Application Status */}
              <div className="relative group">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Application Status</label>
                <div className="relative">
                  <select
                    value={appStatusFilter}
                    onChange={(e) => setAppStatusFilter(e.target.value)}
                    className="w-full appearance-none bg-white border-2 border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 transition-all shadow-sm hover:border-[#0B1C2D]/70 group-hover:shadow-md text-sm sm:text-base"
                  >
                    <option value="ALL">All</option>
                    <option value="APPLIED">APPLIED</option>
                    <option value="EXAM">EXAM</option>
                    <option value="INTERVIEW">INTERVIEW</option>
                    <option value="SELECTED">SELECTED</option>
                    <option value="REJECTED">REJECTED</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-600 pointer-events-none transition-transform group-hover:scale-110" />
                </div>
              </div>

              {/* Fees Status */}
              <div className="relative group">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Fees Status</label>
                <div className="relative">
                  <select
                    value={feesStatusFilter}
                    onChange={(e) => setFeesStatusFilter(e.target.value)}
                    className="w-full appearance-none bg-white border-2 border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 transition-all shadow-sm hover:border-[#0B1C2D]/70 group-hover:shadow-md text-sm sm:text-base"
                  >
                    <option value="ALL">All</option>
                    <option value="PENDING">PENDING</option>
                    <option value="PAID">PAID</option>
                    <option value="FAILED">FAILED</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-600 pointer-events-none transition-transform group-hover:scale-110" />
                </div>
              </div>

              {/* Interview Status */}
              <div className="relative group">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Interview Status</label>
                <div className="relative">
                  <select
                    value={interviewStatusFilter}
                    onChange={(e) => setInterviewStatusFilter(e.target.value)}
                    className="w-full appearance-none bg-white border-2 border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 transition-all shadow-sm hover:border-[#0B1C2D]/70 group-hover:shadow-md text-sm sm:text-base"
                  >
                    <option value="ALL">All</option>
                    <option value="PROCESSING">PROCESSING</option>
                    <option value="SCHEDULED">SCHEDULED</option>
                    <option value="NOT_SCHEDULED">NOT_SCHEDULED</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-600 pointer-events-none transition-transform group-hover:scale-110" />
                </div>
              </div>

              {/* Clear Status */}
              <div className="relative group">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Clear Status</label>
                <div className="relative">
                  <select
                    value={clearStatusFilter}
                    onChange={(e) => setClearStatusFilter(e.target.value)}
                    className="w-full appearance-none bg-white border-2 border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-[#0B1C2D] focus:ring-2 focus:ring-[#0B1C2D]/20 transition-all shadow-sm hover:border-[#0B1C2D]/70 group-hover:shadow-md text-sm sm:text-base"
                  >
                    <option value="ALL">All</option>
                    <option value="PENDING">PENDING</option>
                    <option value="CLEARED">CLEARED</option>
                    <option value="NOT_CLEARED">NOT_CLEARED</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-600 pointer-events-none transition-transform group-hover:scale-110" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-[#0B1C2D]" />
            <span className="ml-4 text-xl text-gray-600">Loading payments...</span>
          </div>
        ) : payments.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-xl bg-white rounded-2xl shadow">
            No payments found.
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[1800px]">
                  <thead className="bg-[#0B1C2D] text-white">
                    <tr>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">Payment ID</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">User Name</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">Email</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">Phone</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">App Status</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">Batch</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">Amount</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">Fees Status</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">Interview Status</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">Clear Status</th>
                      <th className="px-4 sm:px-6 py-4 text-sm sm:text-base">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems.map((p) => (
                      <tr key={p.paymentId} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="px-4 sm:px-6 py-4 text-sm font-medium">{p.paymentId}</td>
                        <td className="px-4 sm:px-6 py-4 text-sm">{p.user?.name || "—"}</td>
                        <td className="px-4 sm:px-6 py-4 text-sm break-all">{p.user?.email || "—"}</td>
                        <td className="px-4 sm:px-6 py-4 text-sm">{p.user?.phone || "—"}</td>
                        <td className="px-4 sm:px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                              p.user?.applicationStatus === "SELECTED"
                                ? "bg-green-100 text-green-800"
                                : p.user?.applicationStatus === "INTERVIEW"
                                ? "bg-blue-100 text-blue-800"
                                : p.user?.applicationStatus === "EXAM"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {p.user?.applicationStatus || "—"}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-sm">{p.batch?.name || "—"}</td>
                        <td className="px-4 sm:px-6 py-4 text-sm font-bold">
                          ₹{p.amount?.toLocaleString("en-IN") || "0"}
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                              p.status === "PAID"
                                ? "bg-green-100 text-green-800"
                                : p.status === "FAILED"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {p.status || "—"}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                              p.interview?.status === "SCHEDULED"
                                ? "bg-green-100 text-green-800"
                                : p.interview?.status === "PROCESSING"
                                ? "bg-orange-100 text-orange-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {p.interview?.status || "—"}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                              p.interview?.clearStatus === "CLEARED"
                                ? "bg-green-100 text-green-800"
                                : p.interview?.clearStatus === "NOT_CLEARED"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {p.interview?.clearStatus || "—"}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-sm">
                          {new Date(p.createdAt).toLocaleString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination - Responsive */}
            {totalPages > 1 && (
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-600 order-2 sm:order-1">
                  Showing {startIndex + 1}–{endIndex} of {totalItems}
                </div>

                <div className="flex items-center gap-1 sm:gap-2 flex-wrap order-1 sm:order-2">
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
      </div>
    </div>
  );
};

export default AdminPayments;
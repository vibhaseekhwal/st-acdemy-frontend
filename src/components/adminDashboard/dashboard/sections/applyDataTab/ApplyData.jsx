// ApplyData.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  Loader2,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Filter,
  Eye,
} from "lucide-react";
import { getAllUsers } from "../../../../../apiRoutes/apiRoute"; // adjust path

const ITEMS_PER_PAGE = 10;

export default function ApplyData() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [educationFilter, setEducationFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Modal
  const [selectedUser, setSelectedUser] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const data = await getAllUsers();
        setUsers(data || []);
        setFilteredUsers(data || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load applied users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Apply filters + search
  useEffect(() => {
    let result = [...users];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((user) => {
        const createdAtStr = new Date(user.createdAt).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }).toLowerCase();

        return (
          user._id?.toLowerCase().includes(q) ||
          user.name?.toLowerCase().includes(q) ||
          user.email?.toLowerCase().includes(q) ||
          user.phone?.toLowerCase().includes(q) ||
          String(user.age || "").includes(q) ||
          user.city?.toLowerCase().includes(q) ||
          createdAtStr.includes(q)
        );
      });
    }

    if (educationFilter !== "ALL") {
      result = result.filter((user) => user.education === educationFilter);
    }

    if (statusFilter !== "ALL") {
      result = result.filter((user) => user.applicationStatus === statusFilter);
    }

    setFilteredUsers(result);
    setCurrentPage(1);
  }, [users, searchQuery, educationFilter, statusFilter]);

  // Pagination
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentPageUsers = filteredUsers.slice(startIndex, endIndex);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxShow = 5;
    if (totalPages <= maxShow) {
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

  const clearFilters = () => {
    setSearchQuery("");
    setEducationFilter("ALL");
    setStatusFilter("ALL");
  };

  const openUserModal = (user) => setSelectedUser(user);
  const closeModal = () => setSelectedUser(null);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="min-h-screen bg-gray-50 p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#0B1C2D] mb-10">
          Applied Users / Applications
        </h1>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-6 items-end">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search by Name, Email, Phone, Age, City, Date..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3.5 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B1C2D]/30"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div className="w-full lg:w-48">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Education</label>
              <div className="relative">
                <select
                  value={educationFilter}
                  onChange={(e) => setEducationFilter(e.target.value)}
                  className="w-full appearance-none border-2 border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-[#0B1C2D]"
                >
                  <option value="ALL">All Education</option>
                  <option value="12th Pass">12th Pass</option>
                  <option value="Graduate">Graduate</option>
                  <option value="Post Graduate">Post Graduate</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none" />
              </div>
            </div>

            <div className="w-full lg:w-48">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Application Status</label>
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full appearance-none border-2 border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-[#0B1C2D]"
                >
                  <option value="ALL">All Status</option>
                  <option value="APPLIED">APPLIED</option>
                  <option value="EXAM">EXAM</option>
                  <option value="INTERVIEW">INTERVIEW</option>
                  <option value="SELECTED">SELECTED</option>
                  <option value="REJECTED">REJECTED</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none" />
              </div>
            </div>

            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition flex items-center gap-2 whitespace-nowrap"
            >
              <Filter size={18} />
              Clear
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-[#0B1C2D]" />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-16 text-gray-500 text-lg">
              No applications found
            </div>
          ) : (
            <>
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left min-w-[1200px]">
                  <thead className="bg-[#0B1C2D] text-white">
                    <tr>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Phone</th>
                      <th className="px-6 py-4">Applied On</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentPageUsers.map((user) => (
                      <tr key={user._id} className="border-b hover:bg-gray-50 transition">
                        <td className="px-6 py-4 font-medium">{user.name || "—"}</td>
                        <td className="px-6 py-4">{user.email || "—"}</td>
                        <td className="px-6 py-4">{user.phone || "—"}</td>
                        <td className="px-6 py-4">
                          {new Date(user.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                              user.applicationStatus === "SELECTED"
                                ? "bg-green-100 text-green-800"
                                : user.applicationStatus === "REJECTED"
                                ? "bg-red-100 text-red-800"
                                : user.applicationStatus === "INTERVIEW"
                                ? "bg-blue-100 text-blue-800"
                                : user.applicationStatus === "EXAM"
                                ? "bg-purple-100 text-purple-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {user.applicationStatus || "APPLIED"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => openUserModal(user)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B1C2D] text-white rounded-lg hover:bg-[#1a2f45] transition text-sm font-medium"
                          >
                            <Eye size={16} />
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t">
                  <div className="text-sm text-gray-600">
                    Showing {startIndex + 1}–{Math.min(endIndex, totalItems)} of {totalItems}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    {pageNumbers.map((page, idx) => (
                      <button
                        key={idx}
                        onClick={() => typeof page === "number" && goToPage(page)}
                        className={`px-3 py-2 rounded-lg min-w-[36px] text-sm font-medium ${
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
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 relative custom-scrollbar overflow-y-auto max-h-[90vh]"
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold text-[#0B1C2D] mb-6">
              Application Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DetailItem label="Full Name" value={selectedUser.name} />
              <DetailItem label="Email" value={selectedUser.email} />
              <DetailItem label="Phone" value={selectedUser.phone} />
              <DetailItem label="Age" value={selectedUser.age} />
              <DetailItem label="City" value={selectedUser.city} />
              <DetailItem label="Education" value={selectedUser.education} />
              <DetailItem label="Availability" value={selectedUser.availability} />
              <DetailItem
                label="Application Status"
                value={
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      selectedUser.applicationStatus === "SELECTED"
                        ? "bg-green-100 text-green-800"
                        : selectedUser.applicationStatus === "REJECTED"
                        ? "bg-red-100 text-red-800"
                        : selectedUser.applicationStatus === "INTERVIEW"
                        ? "bg-blue-100 text-blue-800"
                        : selectedUser.applicationStatus === "EXAM"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {selectedUser.applicationStatus || "APPLIED"}
                  </span>
                }
              />
              <DetailItem label="Why Sales?" value={selectedUser.whySales} span={true} />
              <DetailItem
                label="Application ID"
                value={selectedUser._id}
                span={true}
                monospace={true}
              />
              <DetailItem
                label="Applied On"
                value={formatDate(selectedUser.createdAt)}
                span={true}
              />
              <DetailItem
                label="Last Updated"
                value={formatDate(selectedUser.updatedAt)}
                span={true}
              />
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function DetailItem({ label, value, span = false, monospace = false }) {
  return (
    <div className={span ? "md:col-span-2" : ""}>
      <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
      <p className={`text-gray-900 ${monospace ? "font-mono text-sm break-all" : "font-medium"}`}>
        {value || "—"}
      </p>
    </div>
  );
}
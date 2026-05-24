// ViewContact.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  Loader2,
  Search,
  X,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { getAllContacts, deleteContact } from "../../../../../apiRoutes/contactRoutes"; // adjust path

const ITEMS_PER_PAGE = 10;

export default function ViewContact() {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search
  const [searchQuery, setSearchQuery] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Modals
  const [selectedContact, setSelectedContact] = useState(null); // for View
  const [deleteContactId, setDeleteContactId] = useState(null); // for Delete confirmation

  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);
      try {
        const data = await getAllContacts();
        setContacts(data || []);
        setFilteredContacts(data || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load contact messages");
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  // Apply search filter
  useEffect(() => {
    let result = [...contacts];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((contact) => {
        return (
          contact.name?.toLowerCase().includes(q) ||
          contact.email?.toLowerCase().includes(q)
        );
      });
    }

    setFilteredContacts(result);
    setCurrentPage(1);
  }, [contacts, searchQuery]);

  // Pagination logic
  const totalItems = filteredContacts.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
  const currentPageContacts = filteredContacts.slice(startIndex, endIndex);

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

  // Delete handlers
  const openDeleteModal = (id) => setDeleteContactId(id);
  const closeDeleteModal = () => setDeleteContactId(null);

  const confirmDelete = async () => {
    if (!deleteContactId) return;

    try {
      await deleteContact(deleteContactId);
      toast.success("Contact message deleted successfully");
      // Refresh list
      const updated = contacts.filter((c) => c._id !== deleteContactId);
      setContacts(updated);
      setFilteredContacts(updated);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete contact");
    } finally {
      closeDeleteModal();
    }
  };

  // Open view modal
  const openViewModal = (contact) => setSelectedContact(contact);
  const closeViewModal = () => setSelectedContact(null);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#0B1C2D] mb-8">
          View Contact Messages
        </h1>

        {/* Top Stats & Search */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-sm text-gray-600">Total Contacts</p>
              <p className="text-3xl font-bold text-[#0B1C2D]">{contacts.length}</p>
            </div>

            <div className="relative w-full sm:w-96">
              <input
                type="text"
                placeholder="Search by Name or Email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B1C2D]/30"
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
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-[#0B1C2D]" />
          </div>
        ) : filteredContacts.length === 0 ? (
          <div className="text-center py-16 text-gray-500 text-lg bg-white rounded-2xl shadow">
            No contact messages found
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-[#0B1C2D] text-white">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentPageContacts.map((contact) => (
                    <tr key={contact._id} className="border-b hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-medium">{contact.name || "—"}</td>
                      <td className="px-6 py-4 break-all">{contact.email || "—"}</td>
                      <td className="px-6 py-4">{contact.subject || "—"}</td>
                      <td className="px-6 py-4 text-center flex justify-center gap-3">
                        <button
                          onClick={() => openViewModal(contact)}
                          className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition"
                          title="View Message"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => openDeleteModal(contact._id)}
                          className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
                          title="Delete Contact"
                        >
                          <Trash2 size={18} />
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
                  Showing {startIndex + 1}–{endIndex} of {totalItems}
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
                    className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* View Modal */}
        {selectedContact && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] custom-scrollbar overflow-y-auto"
            >
              <button
                onClick={closeViewModal}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
              >
                <X size={24} />
              </button>

              <h2 className="text-2xl font-bold text-[#0B1C2D] mb-6">
                Contact Message Details
              </h2>

              <div className="space-y-6">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-medium text-gray-900">{selectedContact.name}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-gray-900">{selectedContact.email}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Subject</p>
                  <p className="font-medium text-gray-900">{selectedContact.subject}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">Messages</p>
                  <div className="space-y-4">
                    {selectedContact.messages?.map((msg, idx) => (
                      <div key={idx} className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-gray-900">{msg.message}</p>
                        <p className="text-sm text-gray-500 mt-2">
                          {new Date(msg.date).toLocaleString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-gray-500">
                  Received on: {new Date(selectedContact.createdAt).toLocaleString("en-IN")}
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteContactId && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative"
            >
              <button
                onClick={closeDeleteModal}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
              >
                <X size={24} />
              </button>

              <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">
                Confirm Delete
              </h2>

              <p className="text-center text-gray-700 mb-8">
                Are you sure you want to delete this contact message? This action cannot be undone.
              </p>

              <div className="flex gap-4">
                <button
                  onClick={closeDeleteModal}
                  className="flex-1 py-3 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition"
                >
                  Cancel
                </button>

                <button
                  onClick={confirmDelete}
                  className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} />
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
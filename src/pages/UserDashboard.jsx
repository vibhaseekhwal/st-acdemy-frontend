import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  User,
  Calendar,
  Clock,
  Video,
  CheckCircle,
  XCircle,
  CreditCard,
  Edit,
  FileText,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { format, isAfter, parseISO } from "date-fns"; // date-fns for clean formatting
import { toast } from "react-toastify";
import EditProfileModal from "./modals/EditProfileModal";
import { getUserDashboard } from "../apiRoutes/apiRoute"; // adjust path if needed

export default function Dashboard() {
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await getUserDashboard();
        setDashboardData(data);
        console.log(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard. Please try again.");
        toast.error("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const refreshDashboard = async () => {
  setLoading(true);
  try {
    const data = await getUserDashboard();
    setDashboardData(data);
  } catch (err) {
    toast.error("Failed to refresh dashboard");
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-blue-50">
        <Loader2 className="h-12 w-12 animate-spin text-[#0B1C2D]" />
      </div>
    );
  }

  if (error || !dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-blue-50">
        <div className="text-center">
          <p className="text-xl text-red-600">{error || "No data available"}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-3 bg-[#0B1C2D] text-white rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const { userInfo, examInfo, interviewInfo, trainingInfo } = dashboardData;
  const now = new Date();

  // Format dates safely
  const formatDate = (dateStr) => {
    if (!dateStr || dateStr === "COMING_SOON") return "Coming Soon";
    try {
      return format(parseISO(dateStr), "dd MMM yyyy");
    } catch {
      return "Invalid Date";
    }
  };

  const formatDateTime = (dateStr) => {
    if (!dateStr) return "—";
    try {
      return format(parseISO(dateStr), "dd MMM yyyy, hh:mm a");
    } catch {
      return "—";
    }
  };

  const canViewResult = examInfo?.resultDate && isAfter(now, parseISO(examInfo.resultDate));

  return (
    <section className="bg-gradient-to-b from-white to-blue-50 min-h-screen py-10 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header + Edit Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 md:mb-12 gap-4"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Welcome, {userInfo?.name || "User"} 👋
            </h1>
            <p className="mt-2 text-gray-600 text-lg">
              Track your ST Academy application journey
            </p>
          </div>

          <button
            onClick={() => setShowEditModal(true)}
            className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition shadow-sm"
          >
            <Edit size={18} />
            Edit Profile
          </button>
        </motion.div>

        {/* Status Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-12 md:mb-16">
          <StatusCard
            title="Application"
            value={userInfo?.applicationStatus || "APPLIED"}
            icon={FileText}
            color="blue"
          />
          <StatusCard
            title="Exam"
            value={examInfo?.status || "PENDING"}
            icon={CheckCircle}
            color={examInfo?.status === "SUBMITTED" ? "green" : "gray"}
          />
          <StatusCard
            title="Interview"
            value={interviewInfo?.status || "PROCESSING"}
            icon={Calendar}
            color={
              interviewInfo?.status === "SCHEDULED"
                ? "yellow"
                : interviewInfo?.status === "NOT_SCHEDULED"
                ? "red"
                : "gray"
            }
          />
          <StatusCard
            title="Training"
            value={trainingInfo?.status || "NOT_SELECTED"}
            icon={trainingInfo?.status === "SELECTED" ? CheckCircle : XCircle}
            color={trainingInfo?.status === "SELECTED" ? "green" : "gray"}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">

          {/* Exam Details */}
          {examInfo && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 md:p-8 lg:col-span-2"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <FileText className="text-blue-600" /> Exam Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <DetailItem label="Batch Name" value={examInfo.batchName || "—"} />
                <DetailItem label="Application ID" value={examInfo.applicationId || "—"} />
                <DetailItem label="Exam Date" value={formatDateTime(examInfo.examDate)} />
                <DetailItem label="Result Date" value={formatDate(examInfo.resultDate)} />
              </div>

              {canViewResult && (
                <button
                  onClick={() => navigate("/results")}
                  className="w-full sm:w-auto bg-[#0B1C2D] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#0B1C2D]/90 transition flex items-center justify-center gap-2"
                >
                  View Result
                </button>
              )}
            </motion.div>
          )}

          {/* Interview Details */}
          {interviewInfo && interviewInfo.status !== "PROCESSING" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Calendar className="text-yellow-600" /> Interview Details
              </h2>

              {interviewInfo.status === "SCHEDULED" ? (
                <>
                  <div className="space-y-4 mb-6">
                    <DetailItem label="Date" value={formatDate(interviewInfo.date)} />
                    <DetailItem label="Time" value={interviewInfo.time || "—"} />
                    <DetailItem label="Link" value={interviewInfo.link ? "Available" : "Not yet shared"} />
                  </div>

                  {interviewInfo.clearStatus === "CLEARED" ? (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center text-green-800 font-medium">
                      Interview Cleared ✅
                    </div>
                  ) : (
                    <button
                      onClick={() => navigate("/interview-schedule")}
                      className="w-full bg-green-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-700 transition flex items-center justify-center gap-2"
                    >
                      <Video size={20} /> Join Interview
                    </button>
                  )}

                  <p className="mt-4 text-sm text-gray-500 text-center">
                    Link will be active near scheduled time
                  </p>
                </>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center text-red-800">
                  You were not selected for interview.<br />
                  <span className="text-sm mt-2 block">Keep learning and try next time!</span>
                </div>
              )}
            </motion.div>
          )}

          {/* Training / Fees Section */}
          {trainingInfo?.status === "SELECTED" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6 md:p-8 lg:col-span-1"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <CheckCircle className="text-green-600" /> Training Selection
              </h2>

              <div className="space-y-5">
                <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
                  <p className="text-xl font-bold text-green-800">Congratulations!</p>
                  <p className="text-green-700 mt-1">You are SELECTED for Training</p>
                </div>

                <DetailItem label="Fees Amount" value={`₹${trainingInfo.feesAmount || 0}`} />
                <DetailItem label="Fees Status" value={trainingInfo.feesStatus || "PENDING"} />

                {trainingInfo.feesStatus === "PENDING" && (
                  <button
                    onClick={() => navigate("/payment")}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:scale-[1.02] transition flex items-center justify-center gap-2 shadow-md"
                  >
                    <CreditCard size={20} /> Pay Now
                  </button>
                )}

                {trainingInfo.feesStatus === "PAID" && (
                  <div className="bg-green-100 text-green-800 p-4 rounded-xl text-center font-medium">
                    Fees Paid Successfully ✓
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>

{showEditModal && (
  <EditProfileModal
    isOpen={showEditModal}
    onClose={() => setShowEditModal(false)}
    initialData={userInfo}
    onSuccess={() => {
      setShowEditModal(false);
      refreshDashboard();
    }}
  />
)}
      </div>
    </section>
  );
}

/* Reusable Components */
function StatusCard({ title, value, icon: Icon, color }) {
  const bgColors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    yellow: "bg-yellow-100 text-yellow-700",
    red: "bg-red-100 text-red-700",
    gray: "bg-gray-100 text-gray-700",
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow-md p-5 md:p-6 border border-gray-100"
    >
      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-3 md:mb-4 ${bgColors[color]}`}>
        <Icon size={20} className="md:size-22" />
      </div>
      <p className="text-sm text-gray-500 font-medium">{title}</p>
      <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1 capitalize">{value.toLowerCase()}</p>
    </motion.div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-base md:text-lg font-semibold text-gray-900 mt-1">{value}</p>
    </div>
  );
}
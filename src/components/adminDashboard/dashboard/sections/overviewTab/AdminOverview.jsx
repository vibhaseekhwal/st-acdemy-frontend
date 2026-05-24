// AdminOverview.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  FileCheck,
  IndianRupee,
  Loader2,
  CheckCircle,
  XCircle,
  Clock,
  Calendar,
} from "lucide-react";
import { toast } from "react-toastify";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { getAdminOverview } from "../../../../../apiRoutes/adminAuthRoute"; // adjust your path

const COLORS = ["#0B1C2D", "#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function AdminOverview() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const data = await getAdminOverview();
        setOverview(data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load dashboard overview");
      } finally {
        setLoading(false);
      }
    };
    fetchOverview();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-[#0B1C2D]" />
      </div>
    );
  }

  if (!overview) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 text-center text-gray-600">
        No overview data available at the moment.
      </div>
    );
  }

  // Prepare chart data
  const applicationStatusData = Object.entries(overview.applicationStatus || {}).map(
    ([name, value]) => ({ name, value })
  );

  const paymentStatusData = [
    { name: "Pending", value: overview.payments?.PENDING?.count || 0 },
    { name: "Paid", value: overview.payments?.PAID?.count || 0 },
    { name: "Failed", value: overview.payments?.FAILED?.count || 0 },
  ];

  const interviewStatusData = Object.entries(overview.interview || {}).map(
    ([name, value]) => ({ name, value })
  );

  const interviewClearData = Object.entries(overview.interviewClear || {}).map(
    ([name, value]) => ({ name, value })
  );

  // Monthly data (assuming only one month for now, can expand later)
  const monthlyData = [
    {
      month: "Current Month",
      users: overview.charts?.monthlyUsers?.[0]?.count || 0,
      exams: overview.charts?.monthlyExams?.[0]?.count || 0,
      revenue: overview.charts?.monthlyRevenue?.[0]?.amount || 0,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1C2D] mb-8">
          Admin Dashboard Overview
        </h1>

        {/* Stats Cards - Responsive grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
          <StatCard
            icon={<Users size={24} />}
            title="Total Users"
            value={overview.totals?.users || 0}
            color="bg-blue-50 text-blue-700"
          />
          <StatCard
            icon={<BookOpen size={24} />}
            title="Total Batches"
            value={`${overview.totals?.batches || 0} (${overview.totals?.activeBatches || 0} active)`}
            color="bg-green-50 text-green-700"
          />
          <StatCard
            icon={<FileCheck size={24} />}
            title="Exam Submissions"
            value={overview.totals?.submissions || 0}
            color="bg-purple-50 text-purple-700"
          />
          <StatCard
            icon={<IndianRupee size={24} />}
            title="Total Revenue"
            value={`₹${overview.payments?.PAID?.amount || 0}`}
            color="bg-amber-50 text-amber-700"
          />
        </div>

        {/* More Stats - Interview & Clear */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
          <SmallStatCard
            icon={<Clock size={20} />}
            title="Interview Processing"
            value={overview.interview?.PROCESSING || 0}
          />
          <SmallStatCard
            icon={<Calendar size={20} />}
            title="Interview Scheduled"
            value={overview.interview?.SCHEDULED || 0}
          />
          <SmallStatCard
            icon={<CheckCircle size={20} />}
            title="Interview Cleared"
            value={overview.interviewClear?.CLEARED || 0}
            color="text-green-600"
          />
          <SmallStatCard
            icon={<XCircle size={20} />}
            title="Interview Not Cleared"
            value={overview.interviewClear?.NOT_CLEARED || 0}
            color="text-red-600"
          />
        </div>

        {/* Charts - Responsive */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* Application Status Pie */}
          <ChartCard title="Application Status">
            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={applicationStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {applicationStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend layout="horizontal" verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          {/* Payment Status Donut */}
          <ChartCard title="Payment Status">
            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {paymentStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} payments`, ""]} />
                  <Legend layout="horizontal" verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        {/* Monthly Activity Bar */}
        <ChartCard title="Monthly Activity (Users & Exams)" className="mb-10">
          <div className="h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="users" fill="#0B1C2D" name="New Users" />
                <Bar dataKey="exams" fill="#2563eb" name="Exams Taken" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* Batch-wise Submissions Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <h2 className="text-xl font-bold text-[#0B1C2D] p-6 pb-4">
            Batch-wise Exam Submissions
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-[#0B1C2D] text-white">
                <tr>
                  <th className="px-6 py-4">Batch Name</th>
                  <th className="px-6 py-4">Batch ID (Full)</th>
                  <th className="px-6 py-4 text-center">Submissions</th>
                </tr>
              </thead>
              <tbody>
                {overview.batchStats?.map((batch) => (
                  <tr key={batch._id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{batch.batchName || "Unnamed Batch"}</td>
                    <td className="px-6 py-4 font-mono text-gray-600 break-all">{batch._id}</td>
                    <td className="px-6 py-4 text-center font-bold text-[#0B1C2D]">
                      {batch.submissions || 0}
                    </td>
                  </tr>
                ))}
                {(!overview.batchStats || overview.batchStats.length === 0) && (
                  <tr>
                    <td colSpan={3} className="px-6 py-10 text-center text-gray-500">
                      No batch submissions recorded yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color = "bg-gray-50 text-gray-700" }) {
  return (
    <div className={`rounded-2xl p-5 sm:p-6 shadow-md ${color}`}>
      <div className="flex flex-col gap-3 items-center justify-between">
        <div className="opacity-80">{icon}</div>
        <div className="flex flex-col justify-center items-center">
          <p className="text-xs sm:text-sm font-medium opacity-80">{title}</p>
          <p className="text-xl md:text-2xl font-bold mt-1">{value}</p>
        </div>
        
      </div>
    </div>
  );
}

function SmallStatCard({ icon, title, value, color = "text-gray-700" }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow border border-gray-100">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-gray-100 ${color}`}>{icon}</div>
        <div>
          <p className="text-xs text-gray-500">{title}</p>
          <p className="text-lg font-bold">{value}</p>
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, children, className = "" }) {
  return (
    <div className={`bg-white rounded-2xl shadow-xl p-5 sm:p-6 border border-gray-100 ${className}`}>
      <h2 className="text-lg sm:text-xl font-bold text-[#0B1C2D] mb-4 sm:mb-6">
        {title}
      </h2>
      {children}
    </div>
  );
}
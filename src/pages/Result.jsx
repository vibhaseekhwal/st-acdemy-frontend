import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { Search, Download, CreditCard, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAllResultConfigs, getPublicResult } from "../apiRoutes/resultRoutes";
import { generateResultPdf } from "../utils/generateResultPdf";

export default function Result() {
  const navigate = useNavigate();

  const [liveConfigs, setLiveConfigs] = useState([]);
  const [loadingConfigs, setLoadingConfigs] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const fetchLiveConfigs = async () => {
      try {
        const res = await getAllResultConfigs();
        const live = res.filter((c) => c.isResultLive);
        setLiveConfigs(live);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingConfigs(false);
      }
    };
    fetchLiveConfigs();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearchLoading(true);
    setResult(null);
    setSearched(true);

    try {
      const res = await getPublicResult({ query: searchQuery.trim() });
      if (res && res.user) {
        setResult(res);
      } else {
        toast.info("No result found");
      }
    } catch (err) {
      toast.error("Failed to fetch result");
    } finally {
      setSearchLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    generateResultPdf(result);
    toast.success("Certificate downloaded as PDF!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-10 sm:mb-14"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1C2D] mb-2">ST Academy</h1>
          <p className="text-xl sm:text-2xl text-gray-700">Official Result Portal</p>
        </motion.div>

        {/* Search Form */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ scale: 0.97 }}
          animate={{ scale: 1 }}
          className="bg-white rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-6 sm:p-10 mb-10 sm:mb-16 max-w-3xl mx-auto"
        >
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Check Your Result</h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Application ID or Phone Number"
              className="flex-1 px-5 sm:px-6 py-4 border-2 border-gray-300 rounded-xl sm:rounded-2xl focus:outline-none focus:border-[#0B1C2D] focus:ring-4 focus:ring-[#0B1C2D]/20 text-base sm:text-lg transition"
              required
            />
            <button
              type="submit"
              disabled={searchLoading}
              className="bg-[#0B1C2D] text-white px-8 sm:px-10 py-4 rounded-xl sm:rounded-2xl font-bold hover:bg-[#0B1C2D]/90 transition flex items-center justify-center gap-3 disabled:opacity-70 min-w-[140px] sm:min-w-[160px]"
            >
              {searchLoading ? <Loader2 className="animate-spin" size={22} /> : <Search size={22} />}
              Search
            </button>
          </div>
        </motion.form>

        {/* Result Certificate */}
        {searched && result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            id="result-certificate"
            className="bg-white border-4 sm:border-8 border-double border-[#0B1C2D] rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl overflow-hidden max-w-4xl mx-auto"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0B1C2D] to-purple-900 text-white py-8 sm:py-12 text-center">
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-1 sm:mb-2">ST ACADEMY</h1>
              <p className="text-lg sm:text-2xl opacity-90">Official Result Certificate</p>
            </div>

            {/* Student Info */}
            <div className="p-6 sm:p-12 text-center bg-gray-50">
              <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 break-words">
                {result.user?.name}
              </h2>
              <p className="text-base sm:text-xl text-gray-700">
                Application ID: <span className="font-bold text-[#0B1C2D]">{result.user?.applicationId}</span>
              </p>
              <p className="text-sm sm:text-lg text-gray-600 mt-2 break-all">
                {result.user?.email} • {result.user?.phone}
              </p>
            </div>

            {/* Exam Performance */}
            <div className="p-6 sm:p-12 bg-gradient-to-r from-blue-50 to-indigo-50">
              <h3 className="text-2xl sm:text-3xl font-bold text-center text-[#0B1C2D] mb-6 sm:mb-8">
                Exam Performance
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:gap-6 text-center">
                <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow">
                  <p className="text-gray-600 text-xs sm:text-sm">Total Q</p>
                  <p className="text-3xl sm:text-4xl font-bold">{result.exam?.totalQuestions || 0}</p>
                </div>
                <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow">
                  <p className="text-gray-600 text-xs sm:text-sm">Attempted</p>
                  <p className="text-3xl sm:text-4xl font-bold">{result.exam?.attemptedQuestions || 0}</p>
                </div>
                <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow">
                  <p className="text-gray-600 text-xs sm:text-sm">Correct</p>
                  <p className="text-3xl sm:text-4xl font-bold text-green-600">
                    {result.exam?.correctAnswers || 0}
                  </p>
                </div>
                <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow">
                  <p className="text-gray-600 text-xs sm:text-sm">Result</p>
                  <p
                    className={`text-3xl sm:text-4xl font-bold ${
                      result.exam?.isPass ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {result.exam?.isPass ? "PASS" : "FAIL"}
                  </p>
                </div>
              </div>
            </div>

            {/* Interview & Training */}
            <div className="p-6 sm:p-12 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl sm:rounded-2xl p-6 sm:p-8">
                <h4 className="text-xl sm:text-2xl font-bold text-center text-orange-800 mb-5 sm:mb-6">
                  Interview
                </h4>
                <div className="text-center space-y-4 text-base sm:text-xl">
                  <p>
                    Status: <b>{result.interview?.status || "N/A"}</b>
                  </p>
                  <p>
                    Clear: <b>{result.interview?.clearStatus || "PENDING"}</b>
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl sm:rounded-2xl p-6 sm:p-8">
                <h4 className="text-xl sm:text-2xl font-bold text-center text-purple-800 mb-5 sm:mb-6">
                  Training
                </h4>
                <div className="text-center space-y-5 sm:space-y-6">
                  <p className="text-2xl sm:text-3xl font-bold text-purple-900">
                    {result.training?.status || "NOT_SELECTED"}
                  </p>

                  {result.training?.status === "SELECTED" && result.training?.fees && (
                    <div>
                      <p className="text-base sm:text-xl font-medium">
                        Fees:{" "}
                        <span className="text-xl sm:text-2xl font-bold text-green-700">
                          ₹{result.training.fees}
                        </span>
                      </p>
                      <button
                        onClick={() => navigate("/payment")}
                        className="mt-5 sm:mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold hover:scale-105 transition shadow-lg text-base sm:text-lg"
                      >
                        <CreditCard size={24} />
                        Pay Fees Now
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Download Button */}
            <div className="text-center py-8 sm:py-12 bg-gray-50">
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-3 sm:gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 sm:px-16 py-4 sm:py-6 rounded-full text-xl sm:text-2xl font-bold hover:scale-105 transition shadow-xl auto sm:w-auto max-w-md mx-auto justify-center"
              >
                <Download size={28} />
                Download as (Pdf)
              </button>
            </div>
          </motion.div>
        )}

        {searched && !result && (
          <div className="text-center py-16 sm:py-20">
            <p className="text-xl sm:text-2xl text-gray-700">No result found</p>
            <p className="text-base sm:text-lg text-gray-600 mt-3 sm:mt-4">
              Please check your Application ID or Phone
            </p>
          </div>
        )}

        
        {/* Live Batches */}
        {loadingConfigs ? null : liveConfigs.length > 0 && (
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-green-800 mb-3">Results Live On</h2>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {liveConfigs.map((c) => (
                <span
                  key={c.batchId}
                  className="bg-green-600 text-white px-3 py-1   rounded-full font-semibold text-sm"
                >
                  {c.batchName}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
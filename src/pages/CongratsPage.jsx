import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { Trophy, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";
import { getUserResult } from "../apiRoutes/examSubmitRoutes";

const CongratsPage = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // 1. Fullscreen exit wala useEffect (sabse pehle)
  useEffect(() => {
    const exitFullscreen = () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitFullscreenElement) {
        document.webkitExitFullscreen?.();
      } else if (document.mozFullScreenElement) {
        document.mozCancelFullScreen?.();
      } else if (document.msFullscreenElement) {
        document.msExitFullscreen?.();
      }
    };

    // Page load hote hi exit kar do
    exitFullscreen();

    // Extra safety: resize/orientation change pe bhi try karo
    window.addEventListener("resize", exitFullscreen);

    return () => {
      window.removeEventListener("resize", exitFullscreen);
    };
  }, []); // empty dependency → sirf ek baar chalega

  // 2. Original useEffect (cleanup + result fetch + back block)
  useEffect(() => {
    // Clear exam data
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith("exam_") || key.includes("cameraPos_")) {
        localStorage.removeItem(key);
      }
    });
    sessionStorage.removeItem("cameraPermission");
    localStorage.removeItem("examCameraAllowed");
    localStorage.removeItem("examFullscreenAllowed");

    // Block back navigation
    window.history.pushState(null, null, window.location.href);
    window.onpopstate = () => {
      window.history.go(1);
      toast.warning("You cannot go back to the exam page!");
    };

    const fetchResult = async () => {
      try {
        const data = await getUserResult();
        setResult(data);
      } catch (err) {
        toast.error("Failed to load result");
      } finally {
        setLoading(false);
      }
    };

    fetchResult();

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.onpopstate = null;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-[#0B1C2D] to-black flex items-center justify-center">
        <div className="text-white text-2xl sm:text-3xl font-bold animate-pulse">
          Processing Your Result...
        </div>
      </div>
    );
  }

  const score = result?.score || { totalQuestions: 0, attemptedQuestions: 0, correctAnswers: 0 };
  const percentage = score.totalQuestions > 0 ? Math.round((score.correctAnswers / score.totalQuestions) * 100) : 0;

  // Confetti ke liye better height (pura page cover kare)
  const confettiHeight = Math.max(
    windowSize.height,
    document.documentElement.scrollHeight,
    document.body.scrollHeight
  );

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-[#0B1C2D] via-black to-[#0B1C2D]/80 flex flex-col">
      {/* Full-screen Confetti with dynamic height */}
      <Confetti
        width={windowSize.width}
        height={confettiHeight}
        numberOfPieces={150}
        gravity={0.1}
        recycle={true}
        colors={["#FFD700", "#FF3366", "#00FF88", "#3366FF", "#FFFFFF"]}
      />

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-5 sm:py-12 text-center text-white">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="mb-6 sm:mb-10"
        >
          <Trophy className="w-20 h-20 sm:w-32 sm:h-32 mx-auto text-yellow-400 drop-shadow-2xl" />
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-4xl sm:text-6xl sm:mt-0 mt-10 font-black mb-3 sm:mb-4 tracking-tight"
        >
          Congratulations!
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-base sm:text-xl mb-6 sm:mb-8 max-w-sm sm:max-w-xl mx-auto opacity-90"
        >
          You have successfully completed the Entrance Exam!
        </motion.p>

        {/* Result Card */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-white/20 shadow-2xl w-full max-w-lg sm:max-w-4xl lg:max-w-5xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-10">
            <div>
              <p className="text-xs sm:text-sm opacity-80">Application ID</p>
              <p className="text-base sm:text-xl font-bold break-all">{result?.applicationId || "N/A"}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm opacity-80">Batch</p>
              <p className="text-base sm:text-xl font-bold">{result?.batch?.name || "N/A"}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm opacity-80">Interview Status</p>
              <p className="text-base sm:text-xl font-bold text-yellow-300">
                {result?.interview?.status || "PROCESSING"}
              </p>
            </div>
          </div>

          <div className="text-center mb-6 sm:mb-8">
            <p className="text-sm sm:text-base opacity-90">Your Score</p>
            <p className="text-4xl sm:text-6xl font-black text-yellow-400 mt-1">
              {score.correctAnswers}/{score.totalQuestions}
            </p>
            <p className="text-base sm:text-2xl font-bold mt-1">
              {percentage}% - {percentage >= 60 ? "Excellent" : percentage >= 40 ? "Good" : "Keep Learning"}!
            </p>
          </div>

          <p className="text-xs sm:text-sm text-center opacity-80 mb-6 sm:mb-8 max-w-md mx-auto">
            Your application is under review. We will notify you soon about your interview schedule.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/dashboard")}
            className="px-8 sm:px-12 py-3 sm:py-4 bg-white text-[#0B1C2D] rounded-full font-bold text-base sm:text-lg shadow-2xl hover:shadow-white/30 transition flex items-center justify-center gap-2 mx-auto w-full sm:w-auto"
          >
            Go to Dashboard
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-8 sm:mt-12 text-sm sm:text-base opacity-70"
        >
          Your journey with ST Academy begins now! 🚀
        </motion.p>
      </div>
    </div>
  );
};

export default CongratsPage;
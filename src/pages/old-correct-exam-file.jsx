import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, AlertTriangle, CheckCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";
import {
  getActiveQuestionsByBatchUser,
  getDurationUser,
} from "../apiRoutes/batcheAndQuestionRoutes"; // adjust path
import { submitExam } from "../apiRoutes/examSubmitRoutes"; // adjust path

const ExamMain = () => {
  const { batchId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [warningCount, setWarningCount] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraPosition, setCameraPosition] = useState(() => {
    return localStorage.getItem(`cameraPos_${batchId}`) || "top-right";
  });
  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const sidebarRef = useRef(null); // for auto-scroll

  const STORAGE_PREFIX = `exam_${batchId}_`;

  // Load or fetch data
  useEffect(() => {
    const loadExam = async () => {
      const storedShuffle = localStorage.getItem(STORAGE_PREFIX + "shuffled");
      const storedAnswers = localStorage.getItem(STORAGE_PREFIX + "answers");
      const storedIndex = localStorage.getItem(STORAGE_PREFIX + "index");
      const storedTime = localStorage.getItem(STORAGE_PREFIX + "time");

      if (storedShuffle && storedAnswers && storedIndex && storedTime) {
        setShuffledQuestions(JSON.parse(storedShuffle));
        setSelectedAnswers(JSON.parse(storedAnswers));
        setCurrentIndex(parseInt(storedIndex));
        setTimeLeft(parseInt(storedTime));
      } else {
        try {
          const qRes = await getActiveQuestionsByBatchUser(batchId);
          const allQs = qRes || [];

          const shuffled = [...allQs].sort(() => Math.random() - 0.5);
          localStorage.setItem(STORAGE_PREFIX + "shuffled", JSON.stringify(shuffled));

          setShuffledQuestions(shuffled);
          setSelectedAnswers({});
          setCurrentIndex(0);

          const dRes = await getDurationUser();
          const durationMin = dRes?.duration || 30;
          const durationSec = durationMin * 60;
          localStorage.setItem(STORAGE_PREFIX + "time", durationSec);
          setTimeLeft(durationSec);
        } catch (err) {
          toast.error("Failed to load exam data");
          setTimeLeft(30 * 60);
        }
      }
    };

    loadExam();
  }, [batchId]);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0 || isSubmitted) return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        const next = prev - 1;
        localStorage.setItem(STORAGE_PREFIX + "time", next);
        if (next <= 0) handleSubmit();
        return next;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [timeLeft, isSubmitted, batchId]);

  // Tab switch warning
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && !isSubmitted) {
        const newCount = warningCount + 1;
        setWarningCount(newCount);

        if (newCount === 1) setWarningMessage("Warning 1: Please stay on this exam page!");
        else if (newCount === 2) setWarningMessage("Final Warning: One more switch will auto-submit!");
        else if (newCount >= 3) handleSubmit();

        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 15000);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [warningCount, isSubmitted]);

  // Camera setup
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setCameraStream(stream);
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.warn("Camera denied, continuing without");
      }
    };

    startCamera();

    return () => {
      if (cameraStream) cameraStream.getTracks().forEach(t => t.stop());
    };
  }, []);

  // Save camera position
  useEffect(() => {
    localStorage.setItem(`cameraPos_${batchId}`, cameraPosition);
  }, [cameraPosition, batchId]);

  const cycleCameraPosition = () => {
    const positions = ["top-right", "bottom-right", "bottom-left", "top-left"];
    const currentIdx = positions.indexOf(cameraPosition);
    const nextIdx = (currentIdx + 1) % positions.length;
    setCameraPosition(positions[nextIdx]);
  };

  const selectAnswer = (qId, answer) => {
    const updated = { ...selectedAnswers, [qId]: answer };
    setSelectedAnswers(updated);
    localStorage.setItem(STORAGE_PREFIX + "answers", JSON.stringify(updated));
  };

  const handleSubmit = async () => {
    if (isSubmitted) return;
    setIsSubmitted(true);
    clearInterval(timerRef.current);

    if (cameraStream) cameraStream.getTracks().forEach(t => t.stop());

    Object.keys(localStorage).forEach(key => {
      if (key.startsWith(STORAGE_PREFIX) || key === `cameraPos_${batchId}`) {
        localStorage.removeItem(key);
      }
    });

    const attempted = Object.keys(selectedAnswers).length;
    const answersPayload = Object.entries(selectedAnswers).map(([qId, ans]) => ({
      questionId: qId,
      userAnswer: ans,
    }));

    const payload = {
      batchId,
      totalQuestions: shuffledQuestions.length,
      attemptedQuestions: attempted,
      answers: answersPayload,
    };

    try {
      await submitExam(payload);
      toast.success("Exam submitted successfully!");
      navigate("/congrats");
    } catch (err) {
      toast.error("Failed to submit exam");
      console.error(err);
    }
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Auto-scroll sidebar to active question
  useEffect(() => {
    if (sidebarRef.current) {
      const activeBtn = sidebarRef.current.querySelector(".active");
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
      }
    }
  }, [currentIndex]);

  const currentQ = shuffledQuestions[currentIndex];

  const cameraClasses = {
    "top-right": "top-4 right-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "top-left": "top-4 left-4",
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Floating Camera */}
      {cameraStream && (
        <div
          className={`fixed z-50 w-20 h-20 sm:w-20 sm:h-20 bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-[#0B1C2D] cursor-pointer transition-all ${cameraClasses[cameraPosition]}`}
          onClick={cycleCameraPosition}
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-[#0B1C2D] text-white p-4 shadow-lg z-40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">Entrance Exam</h1>
            <p className="text-xs sm:text-base opacity-80">Batch ID: {batchId}</p>
          </div>
          <div className="flex flex-wrap gap-6 sm:gap-12 text-center">
            <div>
              <p className="text-xs sm:text-sm opacity-80">Total Q</p>
              <p className="text-xl sm:text-3xl font-bold">{shuffledQuestions.length}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm opacity-80">Time Left</p>
              <p className={`text-xl sm:text-3xl font-bold ${timeLeft <= 300 ? "text-red-400" : ""}`}>
                {formatTime(timeLeft)}
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-sm opacity-80">Attempted</p>
              <p className="text-xl sm:text-3xl font-bold">{Object.keys(selectedAnswers).length}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 pt-40 pb-10 sm:pt-30 sm:pb-10 max-w-7xl mx-auto w-full gap-4 sm:gap-6 px-4 sm:px-6 flex-col-reverse sm:flex-row">
        {/* Question Area - Full width on mobile */}
        <div className="flex-1 bg-white rounded-2xl shadow-xl p-6 sm:p-8 order-1 sm:order-2">
          {currentQ ? (
            <>
              <h2 className="text-xl sm:text-3xl font-bold mb-6 sm:mb-8 text-[#0B1C2D]">
                Q{currentIndex + 1}: {currentQ.question}
              </h2>

              <div className="space-y-4 sm:space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedAnswers[currentQ._id] === opt;
                  return (
                    <button
                      key={idx}
                      onClick={() => selectAnswer(currentQ._id, opt)}
                      className={`w-full px-2 sm:px-5 py-3 text-left rounded-xl border-2 text-base sm:text-lg transition-all shadow-sm ${
                        isSelected
                          ? "bg-[#0B1C2D] text-white border-[#0B1C2D] scale-[1.02]"
                          : "border-gray-300 hover:border-[#0B1C2D]/50 hover:bg-gray-50"
                      }`}
                    >
                      <span className="font-bold mr-3 sm:mr-4 text-lg sm:text-xl">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Navigation - Full width on mobile */}
              <div className="flex flex-row justify-between gap-4 mt-10 sm:mt-12">
                <button
                  onClick={() => {
                    const prev = Math.max(0, currentIndex - 1);
                    setCurrentIndex(prev);
                    localStorage.setItem(STORAGE_PREFIX + "index", prev);
                  }}
                  disabled={currentIndex === 0}
                  className="px-5 py-2 sm:px-10 sm:py-4 bg-gray-200 rounded-xl font-bold disabled:opacity-50 flex items-center justify-center gap-3 hover:bg-gray-300 transition w-full sm:w-auto"
                >
                  <ArrowLeft className="w-6 h-6" />
                  Previous
                </button>

                {currentIndex === shuffledQuestions.length - 1 ? (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitted}
                    className="px-5 py-2 sm:px-12 sm:py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition disabled:opacity-50 shadow-lg w-full sm:w-auto"
                  >
                    Submit Exam
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      const next = currentIndex + 1;
                      setCurrentIndex(next);
                      localStorage.setItem(STORAGE_PREFIX + "index", next);
                    }}
                    className="sm:px-10 sm:py-4 px-5 py-2 bg-[#0B1C2D] text-white rounded-xl font-bold hover:bg-[#0B1C2D]/90 transition flex items-center justify-center gap-3 shadow-lg w-full sm:w-auto"
                  >
                    Next
                    <ArrowRight className="w-6 h-6" />
                  </button>
                )}
              </div>
            </>
          ) : (
            <p className="text-center text-gray-600 py-32 text-2xl">Loading exam...</p>
          )}
        </div>

        {/* Sidebar - Bottom on mobile, Left on desktop */}
        <div
          ref={sidebarRef}
          className="bg-white rounded-xl shadow-lg p-4 sm:p-6 overflow-x-auto sm:overflow-y-auto sm:max-h-[80vh] sm:w-72 sm:sticky sm:top-24 order-2 sm:order-1 flex flex-col sm:block"
        >
          <h3 className="text-base sm:static fixed sm:text-lg font-bold mb-3 sm:mb-4 text-center text-[#0B1C2D] sm:text-left">
            Questions
          </h3>
          <div className="flex sm:grid sm:mt-0 mt-10 sm:grid-cols-4 gap-2 sm:gap-4">
            {shuffledQuestions.map((q, i) => {
              const isActive = i === currentIndex;
              const isAttempted = selectedAnswers[q._id] !== undefined;
              return (
                <button
                  key={i}
                  onClick={() => {
                    setCurrentIndex(i);
                    localStorage.setItem(STORAGE_PREFIX + "index", i);
                  }}
                  className={`min-w-[48px] h-12 sm:w-12 sm:h-12 rounded-lg font-bold text-base sm:text-lg transition-all shadow-sm flex items-center justify-center flex-shrink-0 ${
                    isActive
                      ? "bg-[#0B1C2D] text-white ring-2 ring-[#0B1C2D]/50 scale-105"
                      : isAttempted
                      ? "bg-green-100 text-green-800 border-2 border-green-500"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Warning Popup */}
      {showWarning && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-xl px-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-5 rounded-xl shadow-2xl text-center font-semibold text-lg">
            {warningMessage}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamMain;
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, AlertTriangle, CheckCircle, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import {
  getActiveQuestionsByBatchUser,
  getDurationUser,
} from "../apiRoutes/batcheAndQuestionRoutes";
import { submitExam } from "../apiRoutes/examSubmitRoutes";

const ExamMain = () => {
  const { batchId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [warningCount, setWarningCount] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraPosition, setCameraPosition] = useState(
    localStorage.getItem(`cameraPos_${batchId}`) || "top-right"
  );

  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const sidebarRef = useRef(null);

  const STORAGE_PREFIX = `exam_${batchId}_`;
  const WARNING_COUNT_KEY = STORAGE_PREFIX + "warningCount";

  // ─── Load Exam Data + Warning Count ─────────────────────────────────────
  useEffect(() => {
    const loadExamData = async () => {
      setIsLoading(true);
      try {
        const qRes = await getActiveQuestionsByBatchUser(batchId);
        const allQs = qRes || [];
        let shuffled = [...allQs].sort(() => Math.random() - 0.5);

        const storedShuffle = localStorage.getItem(STORAGE_PREFIX + "shuffled");
        if (storedShuffle) {
          shuffled = JSON.parse(storedShuffle);
        } else {
          localStorage.setItem(STORAGE_PREFIX + "shuffled", JSON.stringify(shuffled));
        }

        setShuffledQuestions(shuffled);

        const storedAnswers = localStorage.getItem(STORAGE_PREFIX + "answers");
        const storedIndex = localStorage.getItem(STORAGE_PREFIX + "index");
        if (storedAnswers) setSelectedAnswers(JSON.parse(storedAnswers));
        if (storedIndex) setCurrentIndex(parseInt(storedIndex));

        const storedTime = localStorage.getItem(STORAGE_PREFIX + "time");
        if (storedTime !== null) {
          setTimeLeft(parseInt(storedTime));
        } else {
          const dRes = await getDurationUser();
          const durationMin = dRes?.duration || 30;
          const durationSec = durationMin * 60;
          localStorage.setItem(STORAGE_PREFIX + "time", durationSec);
          setTimeLeft(durationSec);
        }

        // Warning count load – pehli baar nahi hoga to 0
        const storedWarningCount = localStorage.getItem(WARNING_COUNT_KEY);
        setWarningCount(storedWarningCount ? parseInt(storedWarningCount) : 0);

      } catch (err) {
        console.error("Exam load error:", err);
        toast.error("Failed to load exam. Please try again.");
        setTimeLeft(30 * 60);
      } finally {
        setIsLoading(false);
      }
    };

    loadExamData();

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [batchId]);

  // ─── Save warning count only when > 0 ───────────────────────────────────
  useEffect(() => {
    if (warningCount > 0) {
      localStorage.setItem(WARNING_COUNT_KEY, warningCount.toString());
    }
  }, [warningCount]);

  // ─── Timer ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0 || isSubmitted || isLoading) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        localStorage.setItem(STORAGE_PREFIX + "time", next);
        if (next <= 0) handleSubmit();
        return next;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [timeLeft, isSubmitted, isLoading, batchId]);

  // ─── Warning ONLY on Tab Switch ─────────────────────────────────────────
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && !isSubmitted) {
        const newCount = warningCount + 1;
        setWarningCount(newCount);

        if (newCount === 1) setWarningMessage("Warning 1: Please stay on this page!");
        else if (newCount === 2) setWarningMessage("Final Warning: Next tab switch = Auto Submit!");
        else if (newCount >= 3) handleSubmit();

        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 12000);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [warningCount, isSubmitted]);

  // ─── Browser Back Button Disable (No Warning on Back Attempt) ───────────
  useEffect(() => {
    // Browser back ko rokne ke liye (warning nahi badhega)
    window.history.pushState(null, null, window.location.href);

    const handlePopState = () => {
      toast.warn("Back button disabled during exam!");
      window.history.pushState(null, null, window.location.href);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [isSubmitted]);

  // ─── Previous / Next Handlers (No Warning) ──────────────────────────────
  const handlePrevious = () => {
    if (currentIndex === 0) return;
    const prev = currentIndex - 1;
    setCurrentIndex(prev);
    localStorage.setItem(STORAGE_PREFIX + "index", prev);
  };

  const handleNext = () => {
    if (currentIndex === shuffledQuestions.length - 1) return;
    const next = currentIndex + 1;
    setCurrentIndex(next);
    localStorage.setItem(STORAGE_PREFIX + "index", next);
  };

  // ─── Camera Setup ───────────────────────────────────────────────────────
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setCameraStream(stream);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current.play().catch(e => console.warn("Video play error:", e));
          };
        } else {
          const timer = setTimeout(() => {
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              videoRef.current.onloadedmetadata = () => {
                videoRef.current.play().catch(e => console.warn("Video play error:", e));
              };
            }
          }, 100);
          return () => clearTimeout(timer);
        }
      } catch (err) {
        console.warn("Camera access denied", err);
        toast.warn("Camera access denied. Proctoring disabled.");
      }
    };

    startCamera();

    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [batchId]);

  useEffect(() => {
    localStorage.setItem(`cameraPos_${batchId}`, cameraPosition);
  }, [cameraPosition, batchId]);

  const cycleCameraPosition = () => {
    const positions = ["top-right", "bottom-right", "bottom-left", "top-left"];
    const idx = positions.indexOf(cameraPosition);
    setCameraPosition(positions[(idx + 1) % positions.length]);
  };

  const selectAnswer = (qId, answer) => {
    const updated = { ...selectedAnswers, [qId]: answer };
    setSelectedAnswers(updated);
    localStorage.setItem(STORAGE_PREFIX + "answers", JSON.stringify(updated));
  };

  const handleSubmit = async () => {
    if (isSubmitted) return;
    setIsSubmitted(true);
    if (timerRef.current) clearInterval(timerRef.current);

    if (cameraStream) cameraStream.getTracks().forEach((t) => t.stop());

    // Clear sab localStorage keys including warning count
    Object.keys(localStorage).forEach((key) => {
      if (
        key.startsWith(STORAGE_PREFIX) ||
        key.startsWith(`cameraPos_${batchId}`) ||
        key === WARNING_COUNT_KEY
      ) {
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
    if (sec === null) return "--:--";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (sidebarRef.current) {
      const active = sidebarRef.current.querySelector(".active");
      if (active) active.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [currentIndex]);

  const currentQ = shuffledQuestions[currentIndex];

  const cameraClasses = {
    "top-right": "top-4 right-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "top-left": "top-4 left-4",
  };

  if (isLoading || timeLeft === null) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-16 w-16 animate-spin text-[#0B1C2D] mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-800">Loading Exam...</h2>
          <p className="text-gray-600 mt-3">Fetching questions & time. Please wait.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Floating Camera */}
      {cameraStream && (
        <div
          className={`fixed z-50 w-24 h-24 sm:w-32 sm:h-32 bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-[#0B1C2D] cursor-pointer transition-all ${cameraClasses[cameraPosition]}`}
          onClick={cycleCameraPosition}
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
            key={batchId}
          />
        </div>
      )}

      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-[#0B1C2D] text-white p-4 shadow-lg z-40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4">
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
      <div className="flex flex-1 pt-25 sm:pt-25 pb-10 max-w-7xl mx-auto w-full gap-6 px-4 sm:px-6 flex-col-reverse sm:flex-row">
        {/* Question Area */}
        <div className="flex-1 bg-white rounded-2xl shadow-xl p-6 sm:p-8 order-1 sm:order-2">
          {currentQ ? (
            <>
              <h2 className="text-xl sm:text-3xl font-bold mb-6 sm:mb-8 text-[#0B1C2D]">
                Q{currentIndex + 1}: {currentQ.question}
              </h2>

              <div className="space-y-4 sm:space-y-5">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedAnswers[currentQ._id] === opt;
                  return (
                    <button
                      key={idx}
                      onClick={() => selectAnswer(currentQ._id, opt)}
                      className={`w-full px-4 sm:px-6 py-4 text-left rounded-xl border-2 text-base sm:text-lg transition-all shadow-sm ${
                        isSelected
                          ? "bg-[#0B1C2D] text-white border-[#0B1C2D] scale-[1.02]"
                          : "border-gray-300 hover:border-[#0B1C2D]/50 hover:bg-gray-50"
                      }`}
                    >
                      <span className="font-bold mr-4 text-lg sm:text-xl">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row justify-between gap-4 mt-10 sm:mt-12">
                <button
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                  className="px-6 py-3 sm:px-10 sm:py-4 bg-gray-200 rounded-xl font-bold disabled:opacity-50 flex items-center justify-center gap-3 hover:bg-gray-300 transition w-full sm:w-auto"
                >
                  <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  Previous
                </button>

                {currentIndex === shuffledQuestions.length - 1 ? (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitted}
                    className="px-6 py-3 sm:px-12 sm:py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition disabled:opacity-50 shadow-lg w-full sm:w-auto"
                  >
                    Submit Exam
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="px-6 py-3 sm:px-10 sm:py-4 bg-[#0B1C2D] text-white rounded-xl font-bold hover:bg-[#0B1C2D]/90 transition flex items-center justify-center gap-3 shadow-lg w-full sm:w-auto"
                  >
                    Next
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                )}
              </div>
            </>
          ) : (
            <p className="text-center text-gray-600 py-32 text-2xl">No questions available</p>
          )}
        </div>

        {/* Sidebar */}
        <div
          ref={sidebarRef}
          className="bg-white rounded-xl shadow-lg p-4 sm:p-6 overflow-x-auto custom-scrollbar sm:overflow-y-auto sm:max-h-[80vh] sm:w-72 sm:sticky sm:top-32 order-2 sm:order-1"
        >
          <h3 className="text-lg font-bold mb-4 text-center sm:text-left text-[#0B1C2D]">
            Questions
          </h3>
          <div className="flex sm:grid sm:grid-cols-4 gap-2 sm:gap-3">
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
                  className={`min-w-[44px] h-11 sm:w-12 sm:h-12 rounded-lg font-bold text-base transition-all shadow-sm flex items-center justify-center ${
                    isActive
                      ? "bg-[#0B1C2D] text-white ring-2 ring-[#0B1C2D]/60 scale-105"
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
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-xl px-4">
          <div className="bg-red-50 border border-red-400 text-red-800 px-6 py-4 rounded-xl shadow-2xl text-center font-semibold text-base sm:text-lg">
            {warningMessage}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamMain;
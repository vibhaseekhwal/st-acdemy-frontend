import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, Video } from "lucide-react";
import { getUserResult } from "../apiRoutes/examSubmitRoutes"; // ← import your API function here
import interviewImg from "../assets/images/interviewImg.webp";


export default function InterviewSchedule() {
  const [interviewData, setInterviewData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isLoggedIn = true; // ← later use real auth context

  useEffect(() => {
    if (!isLoggedIn) {
      setLoading(false);
      return;
    }

    async function fetchInterview() {
      try {
        const data = await getUserResult();
        setInterviewData(data);
      } catch (err) {
        setError("Failed to load interview details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchInterview();
  }, [isLoggedIn]);

  return (
    <section className="bg-gradient-to-b from-white to-blue-100 min-h-screen py-20">
      <div className="max-w-8xl mx-auto px-4 md:px-6">
        {/* PAGE HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Interview Schedule
          </h1>
          <p className="mt-2 text-gray-600 text-lg">
            {interviewData?.batch?.name || "ST Academy · Batch 1"}
          </p>
        </motion.div>

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-14 items-center">
          {/* LEFT – IMAGE / VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <img
              src={interviewImg}
              alt="Interview Illustration"
              className="w-full max-w-sm md:max-w-2xl drop-shadow-2xl"
            />
            {/* <img
              src="https://illustrations.popsy.co/gray/video-call.svg"
              alt="Interview Illustration"
              className="w-full max-w-sm md:max-w-md drop-shadow-2xl"
            /> */}
          </motion.div>

          {/* RIGHT – CONTENT */}
          {loading ? (
            <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
              <p className="text-gray-600">Loading interview details...</p>
            </div>
          ) : error ? (
            <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
              <p className="text-red-600">{error}</p>
            </div>
          ) : !isLoggedIn ? (
            <PublicView />
          ) : (
            <LoggedInView data={interviewData} />
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PUBLIC VIEW (unchanged) ---------------- */
function PublicView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-3xl shadow-xl p-8 md:p-10"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
        Interviews for Batch 1
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Info icon={Calendar} label="Dates" value="12 – 13 Jan" />
        <Info icon={Video} label="Mode" value="Online / Offline" />
        <Info icon={Users} label="Panel" value="ST Academy Team" />
      </div>

      <p className="mt-8 text-sm text-gray-600 text-center">
        Individual interview slots will be shared with shortlisted candidates.
      </p>
    </motion.div>
  );
}

/* ---------------- LOGGED IN VIEW – now dynamic ---------------- */
function LoggedInView({ data }) {
  const interview = data?.interview || {};
  const hasInterview = interview.status === "SCHEDULED" || interview.status === "CLEARED";

  const formatDate = (isoDate) => {
    if (!isoDate) return "—";
    return new Date(isoDate).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return "—";
    // assuming time is like "12:00" or "14:30"
    return timeStr;
  };

  const joinInterview = () => {
    if (interview.link) {
      window.open(interview.link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-3xl shadow-xl p-8 md:p-10"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-8 text-center">
        Your Interview Slot
      </h2>

      {hasInterview ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <Detail
              icon={Calendar}
              label="Date"
              value={formatDate(interview.date) || "TBD"}
            />
            <Detail
              icon={Clock}
              label="Time"
              value={formatTime(interview.time) || "—"}
            />
            <Detail
              icon={Users}
              label="Panel"
              value="ST Academy Team"
            />
          </div>

          {/* ← Important Guidelines / Roles Section */}
          {interview.status === "SCHEDULED" && (
  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-xl">
    <h3 className="text-lg font-semibold text-yellow-800 mb-3">
      Important Interview Guidelines
    </h3>

    <ul className="space-y-3 text-gray-800 text-sm">
      <li className="flex items-start gap-2">
        <span className="text-yellow-600 font-bold mt-1">•</span>
        <span>
          <strong>Camera and microphone must remain ON</strong> throughout the entire interview. Turning them off at any time is not allowed.
        </span>
      </li>

      <li className="flex items-start gap-2">
        <span className="text-yellow-600 font-bold mt-1">•</span>
        <span>
          A <strong>stable internet connection is mandatory</strong>. Any suspicious, unrelated, or distracting activity during the interview is strictly prohibited and may lead to immediate disqualification.
        </span>
      </li>
    </ul>
  </div>
)}


          {interview.status === "SCHEDULED" && (
            <div className="text-center">
              <button
                onClick={joinInterview}
                disabled={!interview.link}
                className={`inline-flex items-center gap-3 text-white px-10 py-5 rounded-full font-bold text-lg shadow-lg transition transform hover:scale-105 ${
                  interview.link
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-gray-400 cursor-not-allowed opacity-70"
                }`}
              >
                <Video size={22} />
                Join Interview Now
              </button>

              {!interview.link && (
                <p className="mt-4 text-sm text-gray-600">
                  Link will be active at the scheduled time
                </p>
              )}

              {interview.link && (
                <p className="mt-3 text-xs text-gray-500">
                  Make sure your camera & mic are working before joining
                </p>
              )}
            </div>
          )}

          {interview.status === "CLEARED" && (
            <div className="text-center mt-6 space-y-4">
              <p className="text-green-600 font-semibold text-xl">
                🎉 Congratulations! You have cleared the interview.
              </p>
              {interview.link && (
                <p className="text-gray-700">
                  Recording / Feedback link:{" "}
                  <a
                    href={interview.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline font-medium hover:text-blue-800"
                  >
                    Click here to open
                  </a>
                </p>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-600 text-lg">
            No interview scheduled yet for this batch.
          </p>
        </div>
      )}

      {/* Score display */}
      {data?.score && (
        <div className="mt-10 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
          <p>
            Quiz Performance:{" "}
            <span className="font-bold text-gray-900">
              {data.score.correctAnswers} / {data.score.totalQuestions}
            </span>{" "}
            correct answers
          </p>
        </div>
      )}
    </motion.div>
  );
}

/* ---------------- SMALL COMPONENTS (unchanged) ---------------- */

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex flex-col items-center bg-blue-50 rounded-2xl p-6">
      <div className="w-12 h-12 rounded-full bg-blue-400/20 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-[#0B1C2D]" />
      </div>
      <p className="text-sm text-gray-500 font-semibold">{label}</p>
      <p className="text-gray-900 font-bold mt-1">{value}</p>
    </div>
  );
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="bg-blue-50 rounded-2xl p-6 text-center">
      <div className="w-10 h-10 mx-auto rounded-full bg-blue-400/20 flex items-center justify-center mb-3">
        <Icon className="w-5 h-5 text-[#0B1C2D]" />
      </div>
      <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
        {label}
      </p>
      <p className="text-sm font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );
}
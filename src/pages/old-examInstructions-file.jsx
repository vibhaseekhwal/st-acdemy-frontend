// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import {
//   Clock,
//   ListChecks,
//   Layers,
//   AlertTriangle,
//   ArrowRight,
//   CheckCircle,
//   XCircle,
//   Video,
//   Maximize,
//   ChevronDown,
//   LogIn,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { getActiveBatches } from "../apiRoutes/batcheAndQuestionRoutes";

// // Simple way to check if user is logged in (adjust according to your auth setup)
// const isUserLoggedIn = () => {
//   return !!localStorage.getItem("stUserToken"); // ya jo bhi tum use kar rahe ho (jwt, etc.)
// };

// export default function ExamInstructions() {
//   const navigate = useNavigate();
//   const [step, setStep] = useState(1);
//   const [selectedBatch, setSelectedBatch] = useState("");
//   const [batches, setBatches] = useState([]);
//   const [agreed, setAgreed] = useState(false);
//   const [cameraAllowed, setCameraAllowed] = useState(
//     localStorage.getItem("examCameraAllowed") === "true"
//   );
//   const [fullscreenAllowed, setFullscreenAllowed] = useState(
//     localStorage.getItem("examFullscreenAllowed") === "true"
//   );
//   const [loading, setLoading] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(isUserLoggedIn());

//   useEffect(() => {
//     // Sirf logged-in users ke liye batches fetch karo
//     if (isLoggedIn) {
//       const fetchBatches = async () => {
//         try {
//           const response = await getActiveBatches();
//           setBatches(response || []);
//         } catch (error) {
//           console.error("Batches fetch error:", error);
//           toast.error("Failed to load available batches");
//         }
//       };
//       fetchBatches();
//     }
//   }, [isLoggedIn]);

//   const requestCamera = async () => {
//     try {
//       await navigator.mediaDevices.getUserMedia({ video: true });
//       localStorage.setItem("examCameraAllowed", "true");
//       setCameraAllowed(true);
//       toast.success("Camera access granted");
//     } catch (err) {
//       toast.error("Camera permission is required to start exam");
//       setCameraAllowed(false);
//     }
//   };

//   const requestFullscreen = async () => {
//     try {
//       if (document.documentElement.requestFullscreen) {
//         await document.documentElement.requestFullscreen();
//         localStorage.setItem("examFullscreenAllowed", "true");
//         setFullscreenAllowed(true);
//         toast.success("Fullscreen mode enabled");
//       }
//     } catch (err) {
//       toast.error("Fullscreen mode is required to start exam");
//       setFullscreenAllowed(false);
//     }
//   };

//   const handleStartExam = async () => {
//     if (!cameraAllowed || !fullscreenAllowed) {
//       toast.error("Please grant all permissions first");
//       return;
//     }

//     if (!selectedBatch) {
//       toast.error("Please select a batch");
//       return;
//     }

//     setLoading(true);
//     navigate(`/exam/main/${selectedBatch}`);
//   };

//   const handleLoginRedirect = () => {
//     navigate("/login"); // ya jo bhi tumhara login route hai
//   };

//   return (
//     <section className="bg-gradient-to-br from-gray-50 via-white to-[#0B1C2D]/5 min-h-screen py-16 md:py-24">
//       <div className="max-w-7xl mx-auto px-6 md:px-8">

//         {/* HEADER */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-12 md:mb-16"
//         >
//           <span className="inline-block px-6 py-2 rounded-full bg-[#0B1C2D]/10 text-[#0B1C2D] text-sm font-bold uppercase tracking-wider mb-4">
//             ST Academy Entrance Exam
//           </span>
//           <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
//             Get Ready to Start
//             <span className="block text-[#0B1C2D] mt-2">Follow These Steps</span>
//           </h1>
//         </motion.div>

//         {/* TOP INFO CARD – HAMESHA VISIBLE */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//           <InfoCard icon={Clock} title="Duration" value="30 Minutes" desc="Time limit for all sections" />
//           <InfoCard icon={ListChecks} title="Questions" value="40 MCQs" desc="Single correct answer" />
//           <InfoCard icon={Layers} title="Sections" value="3 Sections" desc="Communication • Logic • Sales" />
//         </div>

//         {/* MAIN CARD */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.9 }}
//           className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden max-w-4xl mx-auto"
//         >
//           {!isLoggedIn ? (
//             // Not Logged In View
//             <div className="p-8 md:p-12 text-center">
//               <div className="max-w-lg mx-auto">
//                 <AlertTriangle className="w-20 h-20 mx-auto text-yellow-500 mb-6" />
//                 <h2 className="text-3xl font-bold text-gray-900 mb-6">
//                   Please Login to Continue
//                 </h2>
//                 <p className="text-xl text-gray-700 mb-10">
//                   You need to be logged in to view batches, read rules, and start the exam.
//                 </p>

//                 <button
//                   onClick={handleLoginRedirect}
//                   className="inline-flex items-center gap-3 px-12 py-5 bg-[#0B1C2D] text-white rounded-full font-bold text-xl hover:bg-[#0B1C2D]/90 transition shadow-xl"
//                 >
//                   <LogIn className="w-7 h-7" />
//                   Login Now
//                 </button>

//                 <p className="mt-6 text-gray-600">
//                   Don't have an account?{" "}
//                   <button
//                     onClick={() => navigate("/register")}
//                     className="text-[#0B1C2D] font-medium hover:underline"
//                   >
//                     Register here
//                   </button>
//                 </p>
//               </div>
//             </div>
//           ) : (
//             // Logged In – Normal Flow
//             <>
//               {/* Step 1: Batch Select */}
//               {step === 1 && (
//                 <div className="p-8 md:p-12">
//                   <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Select Your Batch</h2>

//                   {batches.length === 0 ? (
//                     <div className="text-center py-10">
//                       <p className="text-xl text-gray-600">No active batches available right now</p>
//                     </div>
//                   ) : (
//                     <div className="max-w-md mx-auto relative">
//                       <select
//                         value={selectedBatch}
//                         onChange={(e) => setSelectedBatch(e.target.value)}
//                         className="w-full bg-white border-2 border-gray-300 rounded-xl px-5 py-4 text-lg appearance-none focus:outline-none focus:border-[#0B1C2D] focus:ring-4 focus:ring-[#0B1C2D]/20"
//                       >
//                         <option value="">-- Select Batch --</option>
//                         {batches.map((batch) => (
//                           <option key={batch._id} value={batch._id}>
//                             {batch.name} (Start: {new Date(batch.startDate).toLocaleDateString()})
//                           </option>
//                         ))}
//                       </select>
//                       <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500 pointer-events-none" />
//                     </div>
//                   )}

//                   <div className="mt-12 text-center">
//                     <button
//                       onClick={() => setStep(2)}
//                       disabled={!selectedBatch || batches.length === 0}
//                       className={`px-16 py-5 rounded-full font-bold text-2xl flex items-center justify-center mx-auto gap-4 transition shadow-2xl ${
//                         selectedBatch && batches.length > 0
//                           ? "bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/90 text-white hover:shadow-[#0B1C2D]/40"
//                           : "bg-gray-300 text-gray-500 cursor-not-allowed"
//                       }`}
//                     >
//                       Next: Read Rules
//                       <ArrowRight className="w-8 h-8" />
//                     </button>
//                   </div>
//                 </div>
//               )}

//               {/* Step 2: Rules + Agree */}
//               {step === 2 && (
//                 <div className="p-8 md:p-12">
//                   <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Important Rules</h2>

//                   <ul className="space-y-5 max-w-3xl mx-auto mb-12">
//                     <Rule text="Do not switch tabs or minimize the window" warning />
//                     <Rule text="3 tab switches allowed – 3rd will auto-submit exam" warning />
//                     <Rule text="Exam auto-submits when timer reaches 0" />
//                     <Rule text="Only one correct answer per question" />
//                     <Rule text="Stable internet connection required" />
//                     <Rule text="This exam can be attempted only once" />
//                   </ul>

//                   <div className="text-center mb-10">
//                     <label className="inline-flex items-center gap-4 cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={agreed}
//                         onChange={(e) => setAgreed(e.target.checked)}
//                         className="w-6 h-6 text-[#0B1C2D] rounded border-gray-300 focus:ring-[#0B1C2D]"
//                       />
//                       <span className="text-xl font-medium text-gray-800">
//                         I have read and agree to all rules and am ready to proceed
//                       </span>
//                     </label>
//                   </div>

//                   <div className="text-center">
//                     <button
//                       onClick={() => setStep(3)}
//                       disabled={!agreed}
//                       className={`px-16 py-5 rounded-full font-bold text-2xl flex items-center justify-center mx-auto gap-4 transition shadow-2xl ${
//                         agreed
//                           ? "bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/90 text-white hover:shadow-[#0B1C2D]/40"
//                           : "bg-gray-300 text-gray-500 cursor-not-allowed"
//                       }`}
//                     >
//                       Next: Grant Permissions
//                       <ArrowRight className="w-8 h-8" />
//                     </button>
//                   </div>
//                 </div>
//               )}

//               {/* Step 3: Permissions + Start */}
//               {step === 3 && (
//                 <div className="p-8 md:p-12">
//                   <h2 className="text-3xl font-bold text-center mb-10">Grant Permissions</h2>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-3xl mx-auto">
//                     <PermissionCard
//                       icon={Video}
//                       title="Camera Access"
//                       desc="Required for proctoring & identity verification"
//                       status={cameraAllowed}
//                       onRequest={requestCamera}
//                     />

//                     <PermissionCard
//                       icon={Maximize}
//                       title="Fullscreen Mode"
//                       desc="Required to prevent tab switching"
//                       status={fullscreenAllowed}
//                       onRequest={requestFullscreen}
//                     />
//                   </div>

//                   <div className="text-center mt-12">
//                     <button
//                       onClick={handleStartExam}
//                       disabled={loading || !cameraAllowed || !fullscreenAllowed || !selectedBatch}
//                       className={`px-16 py-5 rounded-full font-bold text-2xl flex items-center justify-center mx-auto gap-4 transition shadow-2xl ${
//                         cameraAllowed && fullscreenAllowed && selectedBatch && !loading
//                           ? "bg-gradient-to-r from-green-600 to-green-700 text-white hover:shadow-green-500/40"
//                           : "bg-gray-300 text-gray-500 cursor-not-allowed"
//                       }`}
//                     >
//                       {loading ? (
//                         <>
//                           <div className="w-7 h-7 border-4 border-white/30 border-t-white rounded-full animate-spin" />
//                           Starting Exam...
//                         </>
//                       ) : (
//                         <>
//                           Start Now
//                           <ArrowRight className="w-8 h-8" />
//                         </>
//                       )}
//                     </button>

//                     <p className="mt-6 text-gray-600">
//                       Once started, stay in fullscreen & do not switch tabs
//                     </p>
//                   </div>
//                 </div>
//               )}
//             </>
//           )}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// // Helper Components remain the same...
// // PermissionCard, InfoCard, Rule – no change needed


// // Helper Components
// function PermissionCard({ icon: Icon, title, desc, status, onRequest }) {
//   return (
//     <div className="bg-gray-50 flex flex-col rounded-2xl p-8 text-center">
//       <div className="w-20 h-20 rounded-full bg-[#0B1C2D]/10 flex items-center justify-center mx-auto mb-6">
//         <Icon className="w-10 h-10 text-[#0B1C2D]" />
//       </div>
//       <h3 className="text-xl font-bold mb-3">{title}</h3>
//       <p className="text-gray-600 mb-6">{desc}</p>

//       {status ? (
//         <div className="flex items-center justify-center mt-auto gap-3 text-green-600 font-medium">
//           <CheckCircle className="w-6 h-6" />
//           Access Granted
//         </div>
//       ) : (
//         <button
//           onClick={onRequest}
//           className="w-full bg-[#0B1C2D] text-white py-4 mt-auto rounded-xl font-bold hover:bg-[#0B1C2D]/90 transition"
//         >
//           Grant Access
//         </button>
//       )}
//     </div>
//   );
// }

// function InfoCard({ icon: Icon, title, value, desc }) {
//   return (
//     <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
//       <div className="w-16 h-16 rounded-full bg-[#0B1C2D]/10 flex items-center justify-center mx-auto mb-4">
//         <Icon className="w-8 h-8 text-[#0B1C2D]" />
//       </div>
//       <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide">{title}</p>
//       <p className="text-2xl font-black text-[#0B1C2D] mt-2">{value}</p>
//       <p className="text-sm text-gray-600 mt-2">{desc}</p>
//     </div>
//   );
// }

// function Rule({ text, warning = false }) {
//   return (
//     <li className={`flex items-start gap-4 text-lg ${warning ? "text-red-700" : "text-gray-700"}`}>
//       <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
//         <span className="text-red-600 font-bold text-sm">!</span>
//       </div>
//       <span>{text}</span>
//     </li>
//   );
// }

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  ListChecks,
  Layers,
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  XCircle,
  Video,
  Maximize,
  ChevronDown,
  LogIn,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getActiveBatches } from "../apiRoutes/batcheAndQuestionRoutes";

// Simple way to check if user is logged in
const isUserLoggedIn = () => {
  return !!localStorage.getItem("stUserToken");
};

export default function ExamInstructions() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [batches, setBatches] = useState([]);
  const [agreed, setAgreed] = useState(false);
  const [cameraAllowed, setCameraAllowed] = useState(
    localStorage.getItem("examCameraAllowed") === "true"
  );
  const [fullscreenAllowed, setFullscreenAllowed] = useState(
    localStorage.getItem("examFullscreenAllowed") === "true"
  );
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(isUserLoggedIn());

  useEffect(() => {
    if (isLoggedIn) {
      const fetchBatches = async () => {
        try {
          const response = await getActiveBatches();
          setBatches(response || []);
        } catch (error) {
          console.error("Batches fetch error:", error);
          toast.error("Failed to load available batches");
        }
      };
      fetchBatches();
    }
  }, [isLoggedIn]);

  const requestCamera = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true });
      localStorage.setItem("examCameraAllowed", "true");
      setCameraAllowed(true);
      toast.success("Camera access granted");
    } catch (err) {
      toast.error("Camera permission is required to start exam");
      setCameraAllowed(false);
    }
  };

  const requestFullscreen = async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        localStorage.setItem("examFullscreenAllowed", "true");
        setFullscreenAllowed(true);
        toast.success("Fullscreen mode enabled");
      }
    } catch (err) {
      toast.error("Fullscreen mode is required to start exam");
      setFullscreenAllowed(false);
    }
  };

  const handleStartExam = async () => {
    if (!cameraAllowed || !fullscreenAllowed) {
      toast.error("Please grant all permissions first");
      return;
    }

    if (!selectedBatch) {
      toast.error("Please select a batch");
      return;
    }

    setLoading(true);
    navigate(`/exam/main/${selectedBatch}`);
  };

  const handleLoginRedirect = () => {
    navigate("/login");
  };

  return (
    <section className="bg-gradient-to-br from-gray-50 via-white to-[#0B1C2D]/5 min-h-screen py-12 sm:py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-5 py-1.5 sm:px-6 sm:py-2 rounded-full bg-[#0B1C2D]/10 text-[#0B1C2D] text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
            ST Academy Entrance Exam
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
            Get Ready to Start
            <span className="block text-[#0B1C2D] mt-2">Follow These Steps</span>
          </h1>
        </motion.div>

        {/* TOP INFO CARD */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          <InfoCard icon={Clock} title="Duration" value="30 Minutes" desc="Time limit for all sections" />
          <InfoCard icon={ListChecks} title="Questions" value="40 MCQs" desc="Single correct answer" />
          <InfoCard icon={Layers} title="Sections" value="3 Sections" desc="Communication • Logic • Sales" />
        </div>

        {/* MAIN CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="bg-white/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-white/50 overflow-hidden max-w-4xl mx-auto"
        >
          {!isLoggedIn ? (
            // Not Logged In View
            <div className="p-6 sm:p-8 md:p-12 text-center">
              <div className="max-w-lg mx-auto">
                <AlertTriangle className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-yellow-500 mb-6" />
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                  Please Login to Continue
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-8 sm:mb-10">
                  You need to be logged in to view batches, read rules, and start the exam.
                </p>

                <button
                  onClick={handleLoginRedirect}
                  className="inline-flex items-center gap-2 sm:gap-3 px-8 sm:px-12 py-4 sm:py-5 bg-[#0B1C2D] text-white rounded-full font-bold text-lg sm:text-xl hover:bg-[#0B1C2D]/90 transition shadow-xl"
                >
                  <LogIn className="w-5 h-5 sm:w-6 sm:h-6" />
                  Login Now
                </button>

                <p className="mt-6 text-sm sm:text-base text-gray-600">
                  Don't have an account?{" "}
                  <button
                    onClick={() => navigate("/register")}
                    className="text-[#0B1C2D] font-medium hover:underline"
                  >
                    Register here
                  </button>
                </p>
              </div>
            </div>
          ) : (
            // Logged In – Normal Flow
            <>
              {/* Step 1: Batch Select */}
              {step === 1 && (
                <div className="p-6 sm:p-8 md:p-12">
                  <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">Select Your Batch</h2>

                  {batches.length === 0 ? (
                    <div className="text-center py-8 sm:py-10">
                      <p className="text-lg sm:text-xl text-gray-600">No active batches available right now</p>
                    </div>
                  ) : (
                    <div className="max-w-md mx-auto relative">
                      <select
                        value={selectedBatch}
                        onChange={(e) => setSelectedBatch(e.target.value)}
                        className="w-full bg-white border-2 border-gray-300 rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-base sm:text-lg appearance-none focus:outline-none focus:border-[#0B1C2D] focus:ring-4 focus:ring-[#0B1C2D]/20"
                      >
                        <option value="">-- Select Batch --</option>
                        {batches.map((batch) => (
                          <option key={batch._id} value={batch._id}>
                            {batch.name} (Start: {new Date(batch.startDate).toLocaleDateString()})
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 text-gray-500 pointer-events-none" />
                    </div>
                  )}

                  <div className="mt-8 sm:mt-12 text-center">
                    <button
                      onClick={() => setStep(2)}
                      disabled={!selectedBatch || batches.length === 0}
                      className={`w-full sm:w-auto px-10 sm:px-16 py-4 sm:py-5 rounded-full font-bold text-lg sm:text-2xl flex items-center justify-center mx-auto gap-3 sm:gap-4 transition shadow-2xl ${
                        selectedBatch && batches.length > 0
                          ? "bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/90 text-white hover:shadow-[#0B1C2D]/40"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      Next: Read Rules
                      <ArrowRight className="w-6 h-6 sm:w-8 sm:h-8" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Rules + Agree */}
              {step === 2 && (
                <div className="p-6 sm:p-8 md:p-12">
                  <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-10">Important Rules</h2>

                  <ul className="space-y-4 sm:space-y-5 max-w-3xl mx-auto mb-8 sm:mb-12">
                    <Rule text="Do not switch tabs or minimize the window" warning />
                    <Rule text="3 tab switches allowed – 3rd will auto-submit exam" warning />
                    <Rule text="Exam auto-submits when timer reaches 0" />
                    <Rule text="Only one correct answer per question" />
                    <Rule text="Stable internet connection required" />
                    <Rule text="This exam can be attempted only once" />
                  </ul>

                  <div className="text-center mb-8 sm:mb-10">
                    <label className="inline-flex items-center gap-3 sm:gap-4 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-5 h-5 sm:w-6 sm:h-6 text-[#0B1C2D] rounded border-gray-300 focus:ring-[#0B1C2D]"
                      />
                      <span className="text-base sm:text-xl font-medium text-gray-800">
                        I have read and agree to all rules and am ready to proceed
                      </span>
                    </label>
                  </div>

                  <div className="text-center">
                    <button
                      onClick={() => setStep(3)}
                      disabled={!agreed}
                      className={`w-full sm:w-auto px-10 sm:px-16 py-4 sm:py-5 rounded-full font-bold text-lg sm:text-2xl flex items-center justify-center mx-auto gap-3 sm:gap-4 transition shadow-2xl ${
                        agreed
                          ? "bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/90 text-white hover:shadow-[#0B1C2D]/40"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      Next: Grant Permissions
                      <ArrowRight className="w-6 h-6 sm:w-8 sm:h-8" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Permissions + Start */}
              {step === 3 && (
                <div className="p-6 sm:p-8 md:p-12">
                  <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10">Grant Permissions</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 max-w-3xl mx-auto">
                    <PermissionCard
                      icon={Video}
                      title="Camera Access"
                      desc="Required for proctoring & identity verification"
                      status={cameraAllowed}
                      onRequest={requestCamera}
                    />

                    <PermissionCard
                      icon={Maximize}
                      title="Fullscreen Mode"
                      desc="Required to prevent tab switching"
                      status={fullscreenAllowed}
                      onRequest={requestFullscreen}
                    />
                  </div>

                  <div className="text-center mt-10 sm:mt-12">
                    <button
                      onClick={handleStartExam}
                      disabled={loading || !cameraAllowed || !fullscreenAllowed || !selectedBatch}
                      className={`w-full sm:w-auto px-10 sm:px-16 py-4 sm:py-5 rounded-full font-bold text-lg sm:text-2xl flex items-center justify-center mx-auto gap-3 sm:gap-4 transition shadow-2xl ${
                        cameraAllowed && fullscreenAllowed && selectedBatch && !loading
                          ? "bg-gradient-to-r from-green-600 to-green-700 text-white hover:shadow-green-500/40"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      {loading ? (
                        <>
                          <div className="w-6 h-6 sm:w-7 sm:h-7 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                          Starting Exam...
                        </>
                      ) : (
                        <>
                          Start Now
                          <ArrowRight className="w-6 h-6 sm:w-8 sm:h-8" />
                        </>
                      )}
                    </button>

                    <p className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-600">
                      Once started, stay in fullscreen & do not switch tabs
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// Helper Components (responsive bana diya)
function PermissionCard({ icon: Icon, title, desc, status, onRequest }) {
  return (
    <div className="bg-gray-50 flex flex-col rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center">
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0B1C2D]/10 flex items-center justify-center mx-auto mb-4 sm:mb-6">
        <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#0B1C2D]" />
      </div>
      <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">{title}</h3>
      <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{desc}</p>

      {status ? (
        <div className="flex items-center justify-center mt-auto gap-2 sm:gap-3 text-green-600 font-medium text-sm sm:text-base">
          <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
          Access Granted
        </div>
      ) : (
        <button
          onClick={onRequest}
          className="w-full bg-[#0B1C2D] text-white py-3 mt-auto sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-[#0B1C2D]/90 transition"
        >
          Grant Access
        </button>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, value, desc }) {
  return (
    <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-100 text-center">
      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#0B1C2D]/10 flex items-center justify-center mx-auto mb-3 sm:mb-4">
        <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#0B1C2D]" />
      </div>
      <p className="text-xs sm:text-sm text-gray-500 font-semibold uppercase tracking-wide">{title}</p>
      <p className="text-xl sm:text-2xl font-black text-[#0B1C2D] mt-1 sm:mt-2">{value}</p>
      <p className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">{desc}</p>
    </div>
  );
}

function Rule({ text, warning = false }) {
  return (
    <li className={`flex items-start gap-3 sm:gap-4 text-base sm:text-lg ${warning ? "text-red-700" : "text-gray-700"}`}>
      <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
        <span className="text-red-600 font-bold text-xs sm:text-sm">!</span>
      </div>
      <span>{text}</span>
    </li>
  );
}
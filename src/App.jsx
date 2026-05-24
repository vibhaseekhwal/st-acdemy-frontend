import React, { Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom"; // ← useLocation add karo
import Layout from "./Layout";
import Apply from "./pages/Apply";
import ExamInstructions from "./pages/ExamInstructions";
import UserDashboard from "./pages/UserDashboard";
import InterviewSchedule from "./pages/InterviewSchedule";
import Result from "./pages/Result";
import Payment from "./pages/Payment";
import Login from "./components/authLogin/Login";
import AdminLogin from "./components/adminDashboard/adminLogin/AdminLogin";
import Dashboard from "./components/adminDashboard/dashboard/Dashboard";
import ExamMain from "./pages/ExamMain";
import CongratsPage from "./pages/CongratsPage";
import Program from "./pages/Program";
import UserProtectedRoute from "./apiRoutes/UserProtectedRoute";
import AdminProtectedRoute from "./apiRoutes/AdminProtectedRoute";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsAndConditions from "./components/TermsAndConditions";
import RefundPolicy from "./components/RefundPolicy";
import HelpCenter from "./components/HelpCenter";
import ContactUs from "./components/ContactUs";

// Lazy pages
const Home = React.lazy(() => import("./pages/Home"));
const Exam = React.lazy(() => import("./pages/ExamMain"));

function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <div className="w-10 h-10 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
      <p className="mt-3 text-sm text-gray-600">Loading...</p>
    </div>
  );
}

export default function App() {
  const location = useLocation(); // ← Yeh add karo

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", ""); // #program-timeline → program-timeline
      const element = document.getElementById(id);

      if (element) {
        // Smooth scroll with offset (agar fixed navbar hai to adjust karo)
        const headerOffset = 100; // Navbar ki height jitni hai, adjust kar dena (0 se 120 tak try karo)
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  }, [location]); // Har route change pe run hoga

  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="/exam-instructions" element={<ExamInstructions />} />

          {/* USER PROTECTED */}
          <Route
            path="/dashboard"
            element={
              <UserProtectedRoute>
                <UserDashboard />
              </UserProtectedRoute>
            }
          />

          <Route
            path="/exam/main/:batchId"
            element={
              <UserProtectedRoute>
                <ExamMain />
              </UserProtectedRoute>
            }
          />

          <Route path="/congrats" element={<CongratsPage />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/interview-schedule" element={<InterviewSchedule />} />
          <Route path="/results" element={<Result />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/login" element={<Login />} />
          <Route path="/program" element={<Program />} />

          {/* ADMIN */}
          <Route path="/admin-login" element={<AdminLogin />} />

          <Route
            path="/st-admin-dashboard"
            element={
              <AdminProtectedRoute>
                <Dashboard />
              </AdminProtectedRoute>
            }
          />

          <Route path="/help" element={<HelpCenter />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/terms/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/terms/refund-policy" element={<RefundPolicy />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
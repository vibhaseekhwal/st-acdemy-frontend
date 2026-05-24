import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import MobileSidebar from './MobileSidebar';
import { AnimatePresence } from 'framer-motion';
import { FiMenu } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import ManageBatches from './sections/manageBatchTab/ManageBatches';
import ExamApplicatoin from './sections/applicationExam/ExamApplicatoin';
import ResultData from './sections/resultDataTab/ResultData';
import ApplyData from './sections/applyDataTab/ApplyData';
import AdminPayments from './sections/paymentData/AdminPayments';
import AdminOverview from './sections/overviewTab/AdminOverview';
import ViewContact from './sections/contactTab/ViewContact';

function Dashboard() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeContent, setActiveContent] = useState(() => {
    return sessionStorage.getItem('activeContent') || 'Overview';
  });

  // Check admin token
  useEffect(() => {
    const adminToken = localStorage.getItem('stAdminToken');
    if (!adminToken) {
      navigate('/admin-login');
    }
  }, [navigate]);

  useEffect(() => {
    sessionStorage.setItem('activeContent', activeContent);
  }, [activeContent]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleLogout = () => {
    localStorage.removeItem('stAdminToken'); // <--- admin token remove
    sessionStorage.removeItem('activeContent');
    setIsMobileMenuOpen(false);
    navigate('/admin-login');
    toast.success("Logged out successfully");
  };

  const handleMenuClick = (label) => {
    setActiveContent(label);
    setIsMobileMenuOpen(false);
  };

  // Render content based on activeContent
  const renderContent = () => {
    switch (activeContent) {
      case 'Overview':
        return <AdminOverview/>;
      case 'Manage Batches':
        return <ManageBatches/>;
      case 'Exam Application':
        return <ExamApplicatoin/>;
      case 'Results Data':
        return <ResultData/>;
      case 'Apply Data':
        return <ApplyData/>;
      case 'Payment Data':
        return  <AdminPayments/>;
      case 'View Contacts':
        return  <ViewContact/>;
      default:
        return <AdminOverview/>;
    }
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 flex-shrink-0">
        <Sidebar
          onMenuClick={handleMenuClick}
          onLogout={handleLogout}
          activeContent={activeContent}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">{renderContent()}</div>

      {/* Mobile Hamburger */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          onClick={toggleMobileMenu}
          className="p-2 bg-[#0B1C2D] text-white rounded-md shadow-lg hover:bg-[#0B1C2D]/90 transition"
        >
          <FiMenu size={24} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileSidebar
            onMenuClick={handleMenuClick}
            onLogout={handleLogout}
            activeContent={activeContent}
            closeMenu={toggleMobileMenu}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Dashboard;
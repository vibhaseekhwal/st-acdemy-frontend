import React from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiPackage, FiLogOut, FiX, FiList, FiBarChart, FiFileText, FiDollarSign, FiUser } from 'react-icons/fi';

const menuItems = [
  { label: 'Overview', icon: FiHome },
  { label: 'Manage Batches', icon: FiPackage },
  { label: 'Exam Application', icon: FiList },
  { label: 'Results Data', icon: FiBarChart },
  { label: 'Apply Data', icon: FiFileText },
  { label: 'Payment Data', icon: FiDollarSign },
  { label: 'View Contacts', icon: FiUser },
];

function MobileSidebar({ onMenuClick, onLogout, activeContent, closeMenu }) {
  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 120 }}
      className="fixed top-0 right-0 h-full w-64 bg-white text-black p-4 flex flex-col z-50 shadow-lg"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-[#0B1C2D]">
          ST Academy
        </h1>
        <button onClick={closeMenu}>
          <FiX size={24} />
        </button>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => onMenuClick(item.label)}
                className={`flex items-center gap-3 w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activeContent === item.label
                    ? "bg-[#0B1C2D] text-white"
                    : "text-gray-700 hover:bg-[#0B1C2D]/10 hover:text-[#0B1C2D]"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Logout */}
      <button
        onClick={onLogout}
        className="flex items-center gap-3 mt-auto px-4 py-2 rounded-md bg-[#0B1C2D] text-white text-sm font-medium hover:bg-[#0B1C2D]/90 transition"
      >
        <FiLogOut size={18} />
        Logout
      </button>
    </motion.div>
  );
}

export default MobileSidebar;
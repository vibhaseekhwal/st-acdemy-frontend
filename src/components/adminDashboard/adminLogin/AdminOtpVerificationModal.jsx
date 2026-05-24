import React, { useState, useEffect, useRef } from 'react';
import { FiX, FiLoader } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { adminVerifyOtp, adminResendOtp } from '../../../apiRoutes/adminAuthRoute';

const AdminOtpVerificationModal = ({ isOpen, onClose, email, newPassword }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [isLoadingVerify, setIsLoadingVerify] = useState(false);
  const [isLoadingResend, setIsLoadingResend] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (isOpen) {
      setTimer(30);
      setIsResendDisabled(true);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }

    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setIsResendDisabled(false);
          clearInterval(countdown);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [isOpen]);

  const handleOtpChange = (index, value) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const newOtp = pastedData.split('');
      setOtp(newOtp);
      inputRefs.current[5].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      toast.error('Please enter a 6-digit OTP');
      return;
    }

    setIsLoadingVerify(true);
    try {
      await adminVerifyOtp({ email, otp: otpValue, newPassword });
      toast.success('Admin password reset successfully! Please login again.');
      setOtp(['', '', '', '', '', '']);
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Invalid OTP');
    } finally {
      setIsLoadingVerify(false);
    }
  };

  const handleResendOtp = async () => {
    setIsLoadingResend(true);
    try {
      await adminResendOtp({ email });
      toast.success('OTP resent successfully');
      setTimer(30);
      setIsResendDisabled(true);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setIsLoadingResend(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white mx-2 p-4 rounded-lg shadow-lg max-w-md w-full">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-bold text-gray-700">Admin OTP Verification</h2>
          <button onClick={onClose} className="text-gray-500 cursor-pointer hover:text-gray-700" disabled={isLoadingVerify || isLoadingResend}>
            <FiX size={24} />
          </button>
        </div>
        <p className="text-sm mb-4 text-gray-500">
          Enter the 6-digit OTP sent to admin email.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-between gap-2">
            {otp.map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={otp[index]}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                ref={(el) => (inputRefs.current[index] = el)}
                className="w-12 h-12 text-center text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                disabled={isLoadingVerify || isLoadingResend}
              />
            ))}
          </div>
          <div className="text-sm text-gray-500">
            {isResendDisabled ? (
              <span>Resend in {timer}s</span>
            ) : (
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={isLoadingResend}
                className={`underline ${isLoadingResend ? 'text-gray-400 cursor-not-allowed' : 'text-red-600 hover:text-red-800'}`}
              >
                {isLoadingResend ? <FiLoader className="animate-spin inline mr-2" /> : null}
                Resend OTP
              </button>
            )}
          </div>
          <div className="flex justify-end mt-6 space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 cursor-pointer bg-gray-300 rounded-md"
              disabled={isLoadingVerify || isLoadingResend}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-4 py-2 bg-red-600 text-white rounded-md flex items-center justify-center ${
                isLoadingVerify ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-700'
              }`}
              disabled={isLoadingVerify}
            >
              {isLoadingVerify ? <FiLoader className="animate-spin mr-2" /> : null}
              Verify
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminOtpVerificationModal;
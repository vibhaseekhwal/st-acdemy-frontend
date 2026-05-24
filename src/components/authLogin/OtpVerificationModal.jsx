import React, { useState, useEffect, useRef } from 'react';
import { FiX, FiLoader } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { verifyOtp, resendOtp } from '../../apiRoutes/apiRoute';

const OtpVerificationModal = ({ isOpen, onClose, email, newPassword }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [isLoadingVerify, setIsLoadingVerify] = useState(false);
  const [isLoadingResend, setIsLoadingResend] = useState(false);
  const inputRefs = useRef([]);
  const intervalRef = useRef(null); // <-- yeh add kiya

  // Timer logic with proper cleanup & restart
  useEffect(() => {
    if (isOpen) {
      // Reset everything
      setOtp(['', '', '', '', '', '']);
      setTimer(30);
      setIsResendDisabled(true);
      inputRefs.current[0]?.focus();

      // Clear any existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      // Start new countdown
      intervalRef.current = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setIsResendDisabled(false);
            clearInterval(intervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    // Cleanup on unmount or close
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isOpen]);

  const startTimer = () => {
    setTimer(30);
    setIsResendDisabled(true);

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setIsResendDisabled(false);
          clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleOtpChange = (index, value) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      } else if (!value && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const newOtp = pastedData.split('');
      setOtp(newOtp);
      inputRefs.current[5]?.focus();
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
      await verifyOtp({ email, otp: otpValue, newPassword });
      toast.success('Password reset successfully! Please login again.');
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
      await resendOtp({ email });
      toast.success('OTP resent successfully');
      
      // Reset OTP and restart timer
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
      startTimer(); // <-- yeh important fix
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setIsLoadingResend(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Verify OTP</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX className="w-8 h-8" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-gray-600 mb-5">
          Enter the 6-digit OTP sent to <span className="font-bold">{email}</span>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-3 sm:gap-4 mb-5">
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
                className="w-10 h-10 sm:w-16 sm:h-16 text-3xl font-bold text-center border-2 border-gray-300 rounded-md sm:rounded-2xl focus:outline-none focus:border-[#0B1C2D] focus:ring-4 focus:ring-[#0B1C2D]/20 transition-all"
                disabled={isLoadingVerify || isLoadingResend}
              />
            ))}
          </div>

          <div className="text-right mb-8">
            {isResendDisabled ? (
              <p className="text-lg text-gray-600">
                Resend OTP in <span className="font-bold">{timer}s</span>
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={isLoadingResend}
                className="text-lg font-bold text-[#0B1C2D] underline hover:text-[#0B1C2D]/80 cursor-pointer disabled:opacity-50"
              >
                {isLoadingResend ? "Resending..." : "Resend OTP"}
              </button>
            )}
          </div>

          <div className="flex gap-8">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border-2 border-gray-300 rounded-3xl font-bold text-1xl text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoadingVerify}
              className="flex-1 bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/90 text-white py-3 rounded-3xl font-black text-1xl flex items-center justify-center gap-4 disabled:opacity-70"
            >
              {isLoadingVerify && <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />}
              Verify
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OtpVerificationModal;
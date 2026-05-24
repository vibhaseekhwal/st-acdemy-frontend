import axiosInstance from "./axiosInstance";

/* ================= ADMIN LOGIN ================= */
export const adminLogin = async (credentials) => {
  try {
    const response = await axiosInstance.post("/admin/auth/login", credentials);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= ADMIN FORGOT PASSWORD ================= */
export const adminForgotPassword = async (data) => {
  try {
    const response = await axiosInstance.post("/admin/auth/forgot-password", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= ADMIN VERIFY OTP ================= */
export const adminVerifyOtp = async (data) => {
  try {
    const response = await axiosInstance.post("/admin/auth/verify-otp", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= ADMIN RESEND OTP ================= */
export const adminResendOtp = async (data) => {
  try {
    const response = await axiosInstance.post("/admin/auth/resend-otp", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};


export const getAdminOverview = async () => {
  try {
    const response = await axiosInstance.get("/admin/auth/admin/overview");
    return response.data;
  } catch (error) {
    throw error;
  }
};
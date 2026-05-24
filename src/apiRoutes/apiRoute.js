import axiosInstance from "./axiosInstance";

/* ================= APPLY ================= */
export const applyUser = async (credentials) => {
  try {
    const response = await axiosInstance.post("/auth/apply", credentials);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= LOGIN ================= */
export const loginUser = async (credentials) => {
  try {
    const response = await axiosInstance.post("/auth/login", credentials);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= FORGOT PASSWORD ================= */
export const forgotPassword = async (data) => {
  try {
    const response = await axiosInstance.post("/auth/forgot-password", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= VERIFY OTP ================= */
export const verifyOtp = async (data) => {
  try {
    const response = await axiosInstance.post("/auth/verify-otp", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= RESEND OTP ================= */
export const resendOtp = async (data) => {
  try {
    const response = await axiosInstance.post("/auth/resend-otp", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateUserProfile = async (data) => {
  try {
    const response = await axiosInstance.put("/auth/user/profile", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};


/* ================= USER PROFILE ================= */
export const getUserProfile = async () => {
  try {
    const response = await axiosInstance.get("/auth/user/profile");
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= ADMIN - GET ALL USERS ================= */
export const getAllUsers = async () => {
  try {
    const response = await axiosInstance.get("/auth/user/admin");
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getApplicationStatus = async () => {
  try {
    const response = await axiosInstance.get("auth/user/application-status");
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= USER DASHBOARD ================= */
export const getUserDashboard = async () => {
  try {
    const response = await axiosInstance.get("/auth/dashboard");
    return response.data;
  } catch (error) {
    throw error;
  }
};

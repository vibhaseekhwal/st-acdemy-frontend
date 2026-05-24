import axiosInstance from "./axiosInstance";

/* ===================== USER ===================== */

// Submit Exam (User)
export const submitExam = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/user/exam-submit",
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get User interview
export const getUserResult = async () => {
  try {
    const response = await axiosInstance.get(
      "/user/interview"
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ===================== ADMIN ===================== */

// Get Single User Result (Admin)
export const getAdminResult = async (id) => {
  try {
    const response = await axiosInstance.get(
      `/admin/result/${id}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update Interview Result (Admin)
export const updateInterview = async (id, data) => {
  try {
    const response = await axiosInstance.put(
      `/admin/interview/${id}`,
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateInterviewStatus = async (id, data) => {
  try {
    const response = await axiosInstance.put(
      `/admin/interview-clear/${id}`,
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get Batch Submissions (Admin)
export const getBatchSubmissions = async (batchId) => {
  try {
    const response = await axiosInstance.get(
      `/admin/batch/${batchId}/submissions`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

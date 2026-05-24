import axiosInstance from "./axiosInstance";

/* ===================== BATCH (ADMIN) ===================== */

// Create Batch
export const createBatch = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/admin/batches",
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get All Batches (Admin)
export const getAllBatches = async () => {
  try {
    const response = await axiosInstance.get(
      "/admin/batches"
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update Batch
export const updateBatch = async (id, data) => {
  try {
    const response = await axiosInstance.put(
      `/admin/batches/${id}`,
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete Batch
export const deleteBatch = async (id) => {
  try {
    const response = await axiosInstance.delete(
      `/admin/batches/${id}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ===================== BATCH (USER) ===================== */

// Get Active Batches (User)
export const getActiveBatches = async () => {
  try {
    const response = await axiosInstance.get(
      "/user/batches"
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ===================== QUESTIONS (ADMIN) ===================== */

// Add Question
export const addQuestion = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/admin/questions",
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update Question
export const updateQuestion = async (id, data) => {
  try {
    const response = await axiosInstance.put(
      `/admin/questions/${id}`,
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get All Questions by Batch (Admin)
export const getAllQuestionsByBatchAdmin = async (batchId) => {
  try {
    const response = await axiosInstance.get(
      `/admin/questions/${batchId}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete Question (Admin)
export const deleteQuestion = async (id) => {
  try {
    const response = await axiosInstance.delete(
      `/admin/questions/${id}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};



/* ===================== QUESTIONS (USER) ===================== */

// Get Active Questions by Batch (User)
export const getActiveQuestionsByBatchUser = async (batchId) => {
  try {
    const response = await axiosInstance.get(
      `/user/questions/${batchId}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};


/* ===================== ADMIN ===================== */

// Set Duration (Admin)
export const setDurationAdmin = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/admin/duration",
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get Duration (Admin)
export const getDurationAdmin = async () => {
  try {
    const response = await axiosInstance.get(
      "/admin/duration"
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ===================== USER ===================== */

// Get Duration (User)
export const getDurationUser = async () => {
  try {
    const response = await axiosInstance.get(
      "/user/duration"
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
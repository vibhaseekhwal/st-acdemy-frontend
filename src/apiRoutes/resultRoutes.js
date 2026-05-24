import axiosInstance from "./axiosInstance";

/* ===================== ADMIN ===================== */

// Create / Update Result Config (Upsert)
export const upsertResultConfig = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/admin/result-config",
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get All Result Configs
export const getAllResultConfigs = async () => {
  try {
    const response = await axiosInstance.get(
      "/result-config"
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get Result Config by Batch (Admin)
export const getResultByBatch = async (batchId) => {
  try {
    const response = await axiosInstance.get(
      `/admin/result-config/${batchId}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get Batch Result (Admin)
export const getBatchResult = async (batchId) => {
  try {
    const response = await axiosInstance.get(
      `/admin/result/batch/${batchId}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ===================== PUBLIC ===================== */

// Get Public Result (by applicationId OR phone)
export const getPublicResult = async ({ query }) => {
  try {
    const response = await axiosInstance.get("/result", {
      params: {
        query,
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

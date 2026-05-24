import axiosInstance from "./axiosInstance";

/* ===================== CREATE PAYMENT ORDER ===================== */
export const createPaymentOrder = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/payment/create-order",
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ===================== VERIFY PAYMENT ===================== */
export const verifyPayment = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/payment/verify",
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ===================== GET TRAINING PAYMENT INFO ===================== */
export const getTrainingPaymentInfo = async () => {
  try {
    const response = await axiosInstance.get(
      "/payment/training-info"
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};


export const getPaymentInfo = async () => {
  try {
    const response = await axiosInstance.get(
      "/payment/admin/all"
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

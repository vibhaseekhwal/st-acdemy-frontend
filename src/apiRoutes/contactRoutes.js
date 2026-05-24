import axiosInstance from "./axiosInstance";

/* ===================== PUBLIC ===================== */

// Contact Us (Public)
export const contactUs = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/contact",
      data
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ===================== ADMIN ===================== */

// Get All Contacts (Admin)
export const getAllContacts = async () => {
  try {
    const response = await axiosInstance.get(
      "/contact"
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete Contact (Admin)
export const deleteContact = async (id) => {
  try {
    const response = await axiosInstance.delete(
      `/contact/${id}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

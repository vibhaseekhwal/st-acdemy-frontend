import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    Accept: "application/json",
  },
  timeout: 100000,
});

console.log("BASE URL 👉", import.meta.env.VITE_BASE_URL);


axiosInstance.interceptors.request.use(
  (config) => {
    const path = window.location.pathname;

    let token = null;

    // ✅ Check current route
    if (path.startsWith("/st-admin-dashboard")) {
      token = localStorage.getItem("stAdminToken");
    } else if (path.startsWith("/exam-instructions")) {
      token = localStorage.getItem("stUserToken");
    } else if (path.startsWith("/exam/main")) {
      token = localStorage.getItem("stUserToken");
    } else if (path.startsWith("/congrats")) {
      token = localStorage.getItem("stUserToken");
    } else if (path.startsWith("/dashboard")) {
      token = localStorage.getItem("stUserToken");
    } else if (path.startsWith("/interview-schedule")) {
      token = localStorage.getItem("stUserToken");
    } else if (path.startsWith("/payment")) {
      token = localStorage.getItem("stUserToken");
    } else if (path.startsWith("/")) {
      token = localStorage.getItem("stUserToken");
    }

    // ✅ If token exists, attach it to headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosInstance;

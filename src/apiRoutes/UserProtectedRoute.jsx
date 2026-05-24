import React from "react";
import { Navigate } from "react-router-dom";

const UserProtectedRoute = ({ children }) => {
  const userToken = localStorage.getItem("stUserToken");

  if (!userToken) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default UserProtectedRoute;

import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const stored = localStorage.getItem("user");

  if (!stored) {
    return <Navigate to="/login" />;
  }

  const user = JSON.parse(stored);

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "admin") return <Navigate to="/admin" />;
    if (user.role === "manager") return <Navigate to="/manager" />;
    return <Navigate to="/projects" />;
  }

  return children;
};

export default ProtectedRoute;

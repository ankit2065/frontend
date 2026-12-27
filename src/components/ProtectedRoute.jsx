
import React from "react";
import { Navigate } from "react-router";
import { useAuth } from "../contex/AuthContext";

const ProtectedRoute = ({ children }) => {

  const { user, loading } = useAuth();

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!user) {
    return <Navigate to="/Login" replace />;
  }

  return children;
};

export default ProtectedRoute;
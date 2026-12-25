
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

axios.defaults.withCredentials = true;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch logged-in user
  const fetchMe = async () => {
    try {
      const res = await axios.get("http://localhost:8000/me", {
        withCredentials: true,
      });

      setUser(res.data.user);
    } catch (error) {
      console.log(error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const res = await axios.post(
        "http://localhost:8000/logeed",
        { email, password },
        { withCredentials: true }
      );

      await fetchMe();

      return { success: true, data: res.data };
    } catch (error) {
      const responseData = error.response?.data;

      return {
        success: false,
        message:
          responseData?.message ||
          (typeof responseData === "string" ? responseData : "Login failed")
      };
    }
  };

  // Logout
  const logout = async () => {
    try {
      await axios.post("http://localhost:8000/logout");
      setUser(null);
      return { success: true };
    } catch (error) {
      return { success: false };
    }
  };

  // Check authentication when app loads
  useEffect(() => {
    fetchMe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        logout,
        fetchMe
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};

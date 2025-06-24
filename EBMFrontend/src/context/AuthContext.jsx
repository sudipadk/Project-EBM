// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

// Create the Auth context
const AuthContext = createContext();

// AuthProvider component to wrap the app
export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: null,
    token: null,
  });

  const [loading, setLoading] = useState(true);

  // Load auth state from localStorage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      const storedToken = localStorage.getItem("token");

      if (
        storedUser &&
        storedToken &&
        storedUser !== "undefined" &&
        storedToken !== "undefined"
      ) {
        const parsedUser = JSON.parse(storedUser);

        // Ensure user has role, default to "user" if missing
        if (!parsedUser.role) {
          parsedUser.role = "user";
        }

        setAuth({
          isAuthenticated: true,
          user: parsedUser,
          token: storedToken,
        });
      }
    } catch (error) {
      console.error("Error parsing auth data from localStorage:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Login method to save user and token
  const login = (user, token) => {
    if (!user || !token) {
      console.error("Login failed: Missing user or token");
      return;
    }

    // Ensure user has role
    if (!user.role) {
      user.role = "user";
    }

    try {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      setAuth({
        isAuthenticated: true,
        user,
        token,
      });
    } catch (error) {
      console.error("Error saving auth data:", error);
    }
  };

  // Logout method to clear auth state
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setAuth({
      isAuthenticated: false,
      user: null,
      token: null,
    });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

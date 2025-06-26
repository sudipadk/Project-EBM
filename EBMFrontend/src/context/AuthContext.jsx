// @refresh reset
import React, { createContext, useContext, useState, useEffect } from "react";

// Create the Auth context
const AuthContext = createContext(null);

// Provider component
const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: null,
    accessToken: null,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      const storedAccessToken = localStorage.getItem("accessToken");

      if (
        storedUser &&
        storedAccessToken &&
        storedUser !== "undefined" &&
        storedAccessToken !== "undefined"
      ) {
        const parsedUser = JSON.parse(storedUser);
        if (!parsedUser.role) parsedUser.role = "user";

        setAuth({
          isAuthenticated: true,
          user: parsedUser,
          accessToken: storedAccessToken,
        });
      }
    } catch (err) {
      console.error("AuthContext: Error loading auth:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (user, token) => {
    if (!user || !token) return;
    if (!user.role) user.role = "user";

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("accessToken", token);

    setAuth({
      isAuthenticated: true,
      user,
      accessToken: token,
    });
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    setAuth({
      isAuthenticated: false,
      user: null,
      accessToken: null,
    });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return context;
};

export { AuthProvider, useAuth };

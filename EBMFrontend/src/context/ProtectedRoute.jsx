import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();

  // Wait for auth to load before making decision
  if (loading) return <div className="center">Loading...</div>;

  if (!isAuthenticated) return <Navigate to="/choose-role" />;

  if (allowedRoles && (!user?.role || !allowedRoles.includes(user.role))) {
    return <Navigate to="/unauthorized" />;
  }

  console.log("Auth Loading:", loading);
  console.log("Is Authenticated:", isAuthenticated);
  console.log("User:", user);
  


  return <Outlet />;
};

export default ProtectedRoute;

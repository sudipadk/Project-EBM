import AuthNavbar from "./AuthNavbar";
import UserNavbar from "./UserNavbar";
import OrganizationNavbar from "./OrganizationNavbar";
import { useAuth } from "../context/AuthContext";

export default function MainNavbar() {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return null; // or a loader if you like

  if (!isAuthenticated) return <AuthNavbar />;
  if (user?.role === "user") return <UserNavbar />;
  if (user?.role === "company") return <OrganizationNavbar />;

  return null;
}
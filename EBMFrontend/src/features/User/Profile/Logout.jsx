import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import { IconNotification } from "../../../components/icons/IconNotification";
import { useAuth } from "../../../context/AuthContext"; // ✅ use custom hook

const LogoutButton = () => {
  const navigate = useNavigate();
  const { logout } = useAuth(); // ✅ best practice

  const handleLogout = () => {
    logout(); // clears token & user
    localStorage.removeItem("selectedRole");
    toast.success("Logged out successfully");
    navigate("/choose-role");
  };

  return (
    <Button
      onClick={handleLogout}
      color="neutral"
      fill="text"
      layout="fit"
      icon={<IconNotification />}
    >
      Logout
    </Button>
  );
};

export default LogoutButton;

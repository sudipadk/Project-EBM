import React, { useState } from "react";
import { useLocation} from "react-router-dom";
import styles from "./ViewUserDetails.module.css";
import Button from "../../components/Button"; // adjust path if needed
import axios from "axios";

export default function ViewUserDetails() {
  const { state } = useLocation();
  const [user, setUser] = useState(state?.user || {});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const updateUserStatus = async (statusUpdate) => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.put(
        `http://localhost:4000/api/v1/admin/users/${user._id}`,
        statusUpdate,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setUser(res.data.updatedUser);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    const confirm = window.confirm("Are you sure you want to delete this user?");
    if (!confirm) return;

    updateUserStatus({ isDeleted: true });
  };

  const handleDeactivate = () => {
    updateUserStatus({ isActive: false });
  };

  const handleActivate = () => {
    updateUserStatus({ isActive: true });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>User Details</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className={styles.card}>
        <div className={styles.imageSection}>
          <img
            src={user.profileImg || "https://via.placeholder.com/150"}
            alt="Profile"
            className={styles.profileImg}
          />
        </div>
        <div className={styles.details}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p>
            <strong>Address:</strong>{" "}
            {user.address
              ? `${user.address?.street || ""}, ${user.address?.city || ""}, ${user.address?.district || ""}, ${user.address?.province || ""} (Lat: ${user.address?.lat || "N/A"}, Long: ${user.address?.long || "N/A"})`
              : "N/A"}
          </p>

          <p><strong>Status:</strong> {user.isActive ? "Active" : "Deactivated"}</p>
        </div>
      </div>

      <div className={styles.actions}>
        <Button
          variant="danger"
          onClick={handleDelete}
          disabled={loading || user.isDeleted}
        >
          Delete Account
        </Button>

        {user.isActive ? (
          <Button onClick={handleDeactivate} disabled={loading}>
            Deactivate Account
          </Button>
        ) : (
          <Button onClick={handleActivate} disabled={loading}>
            Activate Account
          </Button>
        )}
      </div>
    </div>
  );
}

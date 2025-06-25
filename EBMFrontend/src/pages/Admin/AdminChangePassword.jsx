import React, { useState } from "react";
import styles from "./AdminChangePassword.module.css";
import Button from "../../components/Button";
import PasswordField from "../../components/PasswordField";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

export default function AdminChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match!");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:4000/api/v1/admin/changePassword",
        { oldPassword, newPassword },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess(response.data.message);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      const msg = err?.response?.data?.message || "Error updating password";
      setError(msg);
    }
  };

  return (
    <>
    <AdminNavbar />
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleChange}>
        <h2>Change Password</h2>

        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}

        <div className={styles.field}>
          <label htmlFor="oldPassword">Old Password</label>
          <PasswordField
            id="oldPassword"
            layout="fw"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="newPassword">New Password</label>
          <PasswordField
            id="newPassword"
            layout="fw"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="confirmPassword">Confirm New Password</label>
          <PasswordField
            id="confirmPassword"
            layout="fw"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <Button type="submit">Update Password</Button>
      </form>
    </div>
    </>
  );
}

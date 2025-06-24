import React from "react";
import styles from "./ViewUserDetails.module.css";
import Button from "../../components/Button"; // adjust path as per your project

export default function ViewUserDetails() {
  const user = {
    name: "Sudip Adhikari",
    username: "sudip123",
    email: "sudip@example.com",
    phone: "+977-9812345678",
    address: "Pokhara, Nepal",
    profileImg: "https://via.placeholder.com/150",
    isActive: false,
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>User Details</h2>
      <div className={styles.card}>
        <div className={styles.imageSection}>
          <img
            src={user.profileImg}
            alt="Profile"
            className={styles.profileImg}
          />
        </div>
        <div className={styles.details}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Address:</strong> {user.address}</p>
          <p><strong>Status:</strong> {user.isActive ? "Active" : "Deactivated"}</p>
        </div>
      </div>

      <div className={styles.actions}>
        <Button variant="danger">Delete Account</Button>
        {user.isActive ? (
          <Button variant="warning">Deactivate Account</Button>
        ) : (
          <Button variant="success">Activate Account</Button>
        )}
      </div>
    </div>
  );
}

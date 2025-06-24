import React from "react";
import styles from "./AdminDashboard.module.css";
import AdminNavbar from "./AdminNavbar"; // Adjust the path

export default function AdminDashboard() {
  return (
    <div className={styles.container}>
      <AdminNavbar />
      <main className={styles.mainContent}>
        <h1>Welcome, Admin</h1>
        <p>This is your dashboard. Use the sidebar to manage users, companies, and reports.</p>
      </main>
    </div>
  );
}

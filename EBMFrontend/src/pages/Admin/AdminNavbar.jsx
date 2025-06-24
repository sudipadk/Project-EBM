import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./AdminNavbar.module.css";
import Button from "../../components/Button";

export default function AdminNavbar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h2>Admin Panel</h2>
      </div>

      <nav className={styles.navLinks}>
        <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>Dashboard</NavLink>
        <NavLink to="/admin/user-management" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>User Management</NavLink>
        <NavLink to="/admin/verify-accounts" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>Verify Accounts</NavLink>
        <NavLink to="/admin/reports" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>Reports & Feedback</NavLink>
      </nav>

      <div className={styles.bottomNav}>
        <NavLink to="/admin/change-password" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>Change Password</NavLink>
        <Button variant="danger" onClick={() => console.log("Logout logic here")}>Logout</Button>
      </div>
    </aside>
  );
}

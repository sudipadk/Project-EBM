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
        <NavLink to="/admin/changePassword" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>Change Password</NavLink>
        <Button layout="fit"
        onClick={() =>{
         console.log("admin logout clicked");
          // Clear admin token from localStorage
         localStorage.removeItem("adminToken")
         window.location.href = "/admin/login";
         }}>

        Logout</Button>

      </div>
    </aside>
  );
}

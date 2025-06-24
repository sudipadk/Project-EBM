import React from "react";
import styles from "./Footer.module.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className={styles.footerWrapper}>
      <div className={styles.content}>
        {/* Branding */}
        <div className={styles.section}>
          <h2 className={styles.logo}>EventHub</h2>
          <p>Your gateway to amazing events across Nepal and beyond.</p>
        </div>

        {/* Quick Links */}
        <div className={styles.section}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/events">Browse Events</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className={styles.section}>
          <h3>For Companies</h3>
          <ul>
            <li><Link to="/post-event">Post an Event</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.section}>
          <h3>Contact</h3>
          <p>Email: support@eventhub.com</p>
          <p>Phone: +977-9800000000</p>
          <p>Address: Kathmandu, Nepal</p>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} EventHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

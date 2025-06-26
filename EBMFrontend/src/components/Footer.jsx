import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footerWrapper}>
      <div className={styles.bottomBar}>
        <p>EBM &copy; {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
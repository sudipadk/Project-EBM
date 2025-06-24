// AuthNavbar.jsx
import styles from "./AuthNavbar.module.css";
import { Link } from "react-router-dom";

export default function AuthNavbar() {
  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>EBM</Link>
      <div className={styles.authButtons}>
        <Link to="/choose-role" className={styles.button}>Login</Link>
        <Link to="/choose-role" className={styles.button}>Signup</Link>
      </div>
    </nav>
  );
}

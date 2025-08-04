import styles from "./UserNavbar.module.css";
import { Link } from "react-router-dom";

import { IconNotification } from "./icons/IconNotification";
import { IconUserProfile } from "./icons/IconUserProfile";
import { IconBag } from "./icons/IconBag";
import { IconDownArrow } from "./icons/IconDownArrow";
import SearchBar from "./SearchBar";
import { cns } from "../utils/classNames";
import LogoutButton from "../features/User/Profile/Logout";
import { useState, useRef, useEffect } from "react";

export default function UserNavbar({ className = "" }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className={cns(styles.navbar, className)}>
      <Link to="/" className={styles.logo}>EBM</Link>

      <div className={styles.searchContainer}>
        <SearchBar />
      </div>

      <div className={styles.navActions}>
        <Link to="/events" className={styles.navItem}>
          <IconBag />
          <span className={styles.navItemText}>Events</span>
        </Link>

        <div className={styles.dropdown} ref={dropdownRef}>
          <div
            className={styles.navItem}
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <img
              src="./default.jpg"
              alt=""
              className={styles.avatar}
            />
            <span className={styles.navItemText}>Profile</span>
            <IconDownArrow />
          </div>

          {dropdownOpen && (
            <div className={styles.dropdownMenu}>
              <Link to="/userProfile" className={styles.dropdownItem}>
                View Profile
              </Link>
              <Link to="/changePassword" className={styles.dropdownItem}>
                Change Password
              </Link>
              <div className={styles.dropdownItem}>
                <LogoutButton />
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

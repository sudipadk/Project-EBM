import styles from "./OrganizationNavbar.module.css";
import { Link } from "react-router-dom";
import { IconBag } from "./icons/IconBag";
import SearchBar from "./SearchBar";
import { cns } from "../utils/classNames";
import { IconPeoplePlus } from "./icons/IconPeoplePlus";
import { IconDownArrow } from "./icons/IconDownArrow";
import { useState, useRef, useEffect } from "react";
import LogoutButton from "../features/User/Profile/Logout";

export default function OrganizationNavbar({ className = "" }) {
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
      <Link to="/org/Dashboard" className={styles.logo}>EBM</Link>

      <div className={styles.searchContainer}>
        <SearchBar />
      </div>

      <div className={styles.navActions}>
        <Link to="/org/Dashboard" className={styles.navItem}>
          <IconBag />
          <span className={styles.navItemText}>Dashboard</span>
        </Link>

        <Link to="/org/postEvent" className={styles.navItem}>
          <IconPeoplePlus />
          <span className={styles.navItemText}>Add Events</span>
        </Link>

        <div className={styles.dropdown} ref={dropdownRef}>
          <div
            className={styles.navItem}
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <img
              src="/profile.png" // replace with actual profile icon/image
              alt="Profile"
              className={styles.avatar}
            />
            <span className={styles.navItemText}>Profile</span>
            <IconDownArrow />
          </div>

          {dropdownOpen && (
            <div className={styles.dropdownMenu}>
              <Link to="/org/orgProfile" className={styles.dropdownItem}>
                View Profile
              </Link>
              <Link to="/org/changePassword" className={styles.dropdownItem}>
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


import styles from "./UserNavbar.module.css"
import {Link} from "react-router-dom";

import { IconNotification } from "./icons/IconNotification"
import { IconUserProfile } from "./icons/IconUserProfile"
import { IconBag } from "./icons/IconBag"
import SearchBar from "./SearchBar"
import { cns } from "../utils/classNames"
import LogoutButton from "../features/User/Profile/Logout";

export default function UserNavbar({ className = "" }) {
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

        <Link to="/userProfile" className={styles.navItem}>
          <IconUserProfile />
          <span className={styles.navItemText}>Profile</span>
        </Link>

        <div className={styles.navItem}>
          <LogoutButton />
          {/* <span className={styles.navItemText}>Logout</span> */}
        </div>
      </div>
    </nav>
  )
}

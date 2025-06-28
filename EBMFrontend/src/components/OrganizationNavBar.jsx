import styles from "./OrganizationNavbar.module.css"
import {Link} from "react-router-dom";

import { IconBag } from "./icons/IconBag"
import SearchBar from "./SearchBar"
import { cns } from "../utils/classNames"
import { IconOrganizationBuilding } from "./icons/IconOrganizationBuilding";
import { IconPeoplePlus } from "./icons/IconPeoplePlus";
import { IconCross } from "./icons/IconCross";
import LogoutButton from "../features/User/Profile/Logout";

export default function OrganizationNavbar({ className = "" }) {
  return (
    <nav className={cns(styles.navbar, className)}>

      <Link to="/org/Dashboard" className={styles.logo}>EBM</Link>
     
      <div className={styles.searchContainer}>
        <SearchBar />
      </div>

      <div className={styles.navActions}>
      <Link to="/org/Dashboard" className={styles.navItem}>
          <IconBag />
          <span className={styles.navItemText}>DashBoard</span>
        </Link>

        <Link to="/org/postEvent" className={styles.navItem}>
          <IconPeoplePlus />
          <span className={styles.navItemText}>Add Events</span>
        </Link>

        <Link to="/org/orgProfile" className={styles.navItem}>
          <IconOrganizationBuilding />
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

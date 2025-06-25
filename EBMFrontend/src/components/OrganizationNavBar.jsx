import styles from "./OrganizationNavbar.module.css"
import {Link} from "react-router-dom";

import { IconBag } from "./icons/IconBag"
import SearchBar from "./SearchBar"
import { cns } from "../utils/classNames"
import { IconOrganizationBuilding } from "./icons/IconOrganizationBuilding";
import { IconPeoplePlus } from "./icons/IconPeoplePlus";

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

        <div className={styles.navItem}>
          <IconPeoplePlus />
          <span className={styles.navItemText}>Add Events</span>
        </div>

        <Link to="/orgProfile" className={styles.navItem}>
          <IconOrganizationBuilding />
          <span className={styles.navItemText}>Profile</span>
        </Link>
      </div>
    </nav>
  )
}

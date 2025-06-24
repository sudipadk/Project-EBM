import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ChooseRole.module.css";
import Button from "../components/Button";
import { FaUser, FaBuilding } from "react-icons/fa";

function ChooseRole() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Choose Your Role</h1>
      <div className={styles.cardContainer}>
        {/* User Card */}
        <div className={styles.card}>
          <FaUser className={styles.icon} />
          <p className={styles.label}>User</p>
          <Button
            className={styles.cardButton}
            onClick={() => {
              localStorage.setItem("selectedRole", "user");
              navigate("/login");
            }}
          >
            Login as User
          </Button>
        </div>

        {/* Organization Card */}
        <div className={styles.card}>
          <FaBuilding className={styles.icon} />
          <p className={styles.label}>Organization</p>
          <Button
            className={styles.cardButton}
            onClick={() => {
              localStorage.setItem("selectedRole", "company");
              navigate("/login");
            }}

          >
            Login as Organization
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ChooseRole;
import React from "react";
import styles from "./EventRegistrationSuccess.module.css";
import UserNavbar from "../../../components/UserNavbar";

const EventRegistrationSuccess = () => {
  return (
    <>
    <UserNavbar />
    <div className={styles.successContainer}>
      <div className={styles.card}>
        <h2 className={styles.title}>🎉 You have successfully registered!</h2>
        <p className={styles.message}>
          Your ticket has been confirmed. Check your email for more details.
        </p>
      </div>
    </div>
  </>
  );
};

export default EventRegistrationSuccess;

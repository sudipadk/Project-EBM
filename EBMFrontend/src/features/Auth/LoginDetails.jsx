import { Link } from "react-router-dom";
import Button from "../../components/Button";
import InputField from "../../components/InputField";
import PasswordField from "../../components/PasswordField";
import styles from "./LoginDetails.module.css";

export default function LoginDetails() {
  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginBox}>
        <div className={styles.loginLeftSection}>
          <div className={styles.formWrapper}>
              <h2>Access your account</h2>
              <p>Log in to your account and easily start managing your events efficiently</p>
              <form>
                  <div className={styles.inputGroup}>
                      <label htmlFor="email">E-mail
                      <span className={styles.required}>*</span></label>
                      <InputField placeholder="Enter your email" layout="md"/>
                  </div>
                  <div className={styles.inputGroup}>
                      <label htmlFor="password">Password
                      <span className={styles.required}>*</span></label>
                      <PasswordField placeholder="Enter your password" layout="md"/>
                  </div>
                  <Button className={styles.loginButton}>Login</Button>
              </form>
          </div>
        </div>

        <div className={styles.loginRightSection}>
                <div className={styles.topLogo}>EBM</div>
                <div className={styles.signupPanel}>
                    <h3>Access your account</h3>
                    <p>Sign up for an account to start creating and managing your events effortlessly</p>
                  <Link to="/signup" className={styles.signupLink}>
                    <Button className={styles.signupButton} layout="fit" fill="outline">Sign Up</Button>
                  </Link>
                </div>
            </div>
    
      </div>
    </div>
    
  );
}
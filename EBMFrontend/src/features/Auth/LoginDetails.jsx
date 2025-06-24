import { useForm } from "react-hook-form";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

import InputField from "../../components/InputField";
import PasswordField from "../../components/PasswordField";
import Button from "../../components/Button";
import { apiLogin } from "../../services/apiAuth";
import { useAuth } from "../../context/AuthContext";
import styles from "./LoginDetails.module.css";

export default function LoginDetails() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth(); // from AuthContext

  const onSubmit = async (data) => {
    setError("");
    const selectedRole = localStorage.getItem("selectedRole") || "user";
  
    try {
      const res = await apiLogin(
        { email: data.email, password: data.password },
        selectedRole
      );
  
      // Destructure user and tokens from res.data
      const { user, token, refreshToken } = res.data;
  
      // Save to auth context
      login(user, token);
  
      // Optionally, save refreshToken somewhere if needed
      localStorage.setItem("refreshToken", refreshToken);
  
      toast.success("Login successful!", {
        autoClose: 2000,
        position: "top-right",
      });
  
      setTimeout(() => {
        if (selectedRole === "user") navigate("/"); // or /user/dashboard
        else if (selectedRole === "company") navigate("/org");
        else if (user.role === "admin") navigate("/admin/dashboard");
        else navigate("/");
      }, 300);
    } catch (err) {
      const errorMessage =
        err.message || err.response?.data?.message || "Login failed. Try again.";
      toast.error(errorMessage, {
        autoClose: 2000,
        position: "top-right",
      });
      setError(errorMessage);
    }
  };
  

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginBox}>
        <div className={styles.loginLeftSection}>
          <div className={styles.formWrapper}>
            <h2>Access your account</h2>
            <p>
              Log in to your account and easily start managing your events
              efficiently
            </p>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className={styles.inputGroup}>
                <label htmlFor="email">
                  E-mail<span className={styles.required}>*</span>
                </label>
                <InputField
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,7}$/,
                      message: "Invalid email format",
                    },
                  })}
                  id="email"
                  placeholder="Enter your email"
                  layout="md"
                />
                <span className={styles.error}>{errors.email?.message}</span>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="password">
                  Password<span className={styles.required}>*</span>
                </label>
                <PasswordField
                  {...register("password", {
                    required: "Password is required",
                  })}
                  id="password"
                  placeholder="Enter your password"
                  layout="md"
                />
                <span className={styles.error}>
                  {errors.password?.message}
                </span>
              </div>

              {error && <p className={styles.error}>{error}</p>}
              <Button type="submit" className={styles.loginButton}>
                Login
              </Button>
            </form>
          </div>
        </div>

        <div className={styles.loginRightSection}>
          <div className={styles.topLogo}>EBM</div>
          <div className={styles.signupPanel}>
            <h3>Access your account</h3>
            <p>
              Sign up for an account to start creating and managing your events
              effortlessly
            </p>
            <Link to="/signup" className={styles.signupLink}>
              <Button className={styles.signupButton} layout="fit" fill="outline">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

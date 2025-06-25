import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import InputField from "../../components/InputField";
import PasswordField from "../../components/PasswordField";
import Button from "../../components/Button";
import { apiSignup } from "../../services/apiAuth";
import styles from "./SignUpDetails.module.css";

export default function SignupDetais() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm();

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setError("");
    const selectedRole = localStorage.getItem("selectedRole") || "user";

    if (data.password !== data.confirmpassword) {
      const msg = "Passwords do not match.";
      setError(msg);
      toast.error(msg, { autoClose: 3000, position: "top-right" });
      return;
    }

    const payload =
      selectedRole === "company"
        ? {
            companyName: data.fullName,
            email: data.email,
            password: data.password,
          }
        : {
            name: data.fullName,
            username: data.username,
            email: data.email,
            password: data.password,
          };

    try {
      await apiSignup(payload, selectedRole);
      toast.success("Signup successful! Redirecting to login...", {
        autoClose: 2000,
        position: "top-right",
      });
      setTimeout(() => navigate("/login"), 300);
    } catch (error) {
      const errorMessage =
        error.message || `Signup failed for ${selectedRole}`;
      setError(errorMessage);
      toast.error(errorMessage, {
        autoClose: 4000,
        position: "top-right",
      });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftPanel}>
        <div className={styles.logo}>EBM</div>
        <div className={styles.loginSection}>
          <h2>Already Signed up?</h2>
          <p>
            Log in to your account to continue creating
            <br /> and managing your events seamlessly
          </p>
          <Link to="/login" className={styles.loginBtn}>
            <Button layout="sm" fill="fill">Log in</Button>
          </Link>
        </div>
      </div>

      <div className={styles.rightPanel}>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.signupForm}>
          <h1>Create Your Account</h1>
          <p>Sign up now to easily start managing your events efficiently</p>

          {/* Full Name */}
          <div className={styles.inputfield}>
            <label htmlFor="fullName">
              Name<span className={styles.requiredAsterisk}>*</span>
            </label>
            <InputField
              {...register("fullName", {
                required: "Name is required",
                minLength: { value: 3, message: "Min 3 characters" },
                pattern: {
                  value: /^[a-zA-Z\s]+$/,
                  message: "Only letters allowed",
                },
              })}
              id="fullName"
              placeholder="Enter your full name"
            />
            <span className={styles.error}>{errors?.fullName?.message}</span>
          </div>

          {/* Username - only for user */}
          {localStorage.getItem("selectedRole") !== "company" && (
            <div className={styles.inputfield}>
              <label htmlFor="username">
                Username<span className={styles.requiredAsterisk}>*</span>
              </label>
              <InputField
                {...register("username", {
                  required: "Username is required",
                  minLength: { value: 3, message: "Min 3 characters" },
                  pattern: {
                    value: /^[a-zA-Z0-9]+$/,
                    message: "Only alphanumeric characters allowed.",
                  },
                })}
                id="username"
                placeholder="Enter your username"
              />
              <span className={styles.error}>
                {errors?.username?.message}
              </span>
            </div>
          )}

          {/* Email */}
          <div className={styles.inputfield}>
            <label htmlFor="email">
              E-mail<span className={styles.requiredAsterisk}>*</span>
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
              layout="fw"
            />
            <span className={styles.error}>{errors?.email?.message}</span>
          </div>

          {/* Password */}
          <div className={styles.inputfield}>
            <label htmlFor="password">
              Password<span className={styles.requiredAsterisk}>*</span>
            </label>
            <PasswordField
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "Min 8 characters" },
              })}
              id="password"
              placeholder="Enter your password"
              layout="fw"
            />
            <span className={styles.error}>{errors?.password?.message}</span>
          </div>

          {/* Confirm Password */}
          <div className={styles.inputfield}>
            <label htmlFor="confirmpassword">
              Confirm Password<span className={styles.requiredAsterisk}>*</span>
            </label>
            <PasswordField
              {...register("confirmpassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === getValues("password") || "Passwords do not match",
              })}
              id="confirmpassword"
              placeholder="Confirm your password"
              layout="fw"
            />
            <span className={styles.error}>
              {errors?.confirmpassword?.message}
            </span>
          </div>

          {/* Display API error (if any) */}
          {error && <p className={styles.error}>{error}</p>}

          <Button type="submit" layout="fw">Sign Up</Button>

          <p className={styles.MobileLoginRedirect}>
            Already have an account?{" "}
            <Link className={styles.MobileLoginLink} to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

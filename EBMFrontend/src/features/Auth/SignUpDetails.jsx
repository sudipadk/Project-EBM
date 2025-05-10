import { useState } from "react";
import { useForm } from "react-hook-form";
import InputField from "../../components/InputField";
import PasswordField from "../../components/PasswordField";
import Button from "../../components/Button";
import { apiSignup } from "../../services/apiAuth";
import styles from "./SignUpDetails.module.css";
import { Link } from "react-router-dom";

export default function Signup() {
  const { register, handleSubmit, formState: { errors }, getValues } = useForm();
  const [error, setError] = useState("");

  const signup = async (data) => {
    setError("");
    if (data.password !== data.confirmpassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const user = await apiSignup({
        name: `${data.username}`,
        email: data.email,
        password: data.password,
        confirmpassword: data.confirmpassword
      });
      console.log("Signup successful!", user);
    } catch (error) {
      console.error("Signup failed", error);
      const errorMessage = error.response?.data?.message || "Something went wrong during signup.";
      setError(errorMessage);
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
        <form onSubmit={handleSubmit(signup)} className={styles.signupForm}>
          <h1>Create Your Account</h1>
          <p>Sign up now to easily start managing your events efficiently</p>

            <div className={styles.inputfield}>
              <label htmlFor="username">
                 Name<span className={styles.required}>*</span>
              </label>
              <InputField
                {...register("username", {
                  required: "Last name is required",
                  minLength: { value: 3, message: "Min 3 characters" },
                  pattern: {
                    value: /^[a-zA-Z\s]+$/,
                    message: "Only letters allowed",
                  },
                })}
                id="username"
                placeholder="Enter your last name"
              />
              <span className={styles.error}>{errors?.lastname?.message}</span>
            </div>

          <div className={styles.inputfield}>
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
              placeholder="Enter your e-mail"
              layout="fw"
            />
            <span className={styles.error}>{errors?.email?.message}</span>
          </div>

          <div className={styles.inputfield}>
            <label htmlFor="password">
              Password<span className={styles.required}>*</span>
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

          <div className={styles.inputfield}>
            <label htmlFor="confirmpassword">
              Confirm Password<span className={styles.required}>*</span>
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
            <span className={styles.error}>{errors?.confirmpassword?.message}</span>
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <Button type="submit" layout="fw">Sign up</Button>

          <p className={styles.MobileLoginRedirect}>
            Already have an account?{" "}
            <a className={styles.MobileLoginLink} href="/login">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

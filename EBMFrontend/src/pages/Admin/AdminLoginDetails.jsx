import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import styles from "./AdminLoginDetails.module.css";
import InputField from "../../components/InputField";
import PasswordField from "../../components/PasswordField";
import Button from "../../components/Button";
import { useAuth } from "../../context/AuthContext";  // <-- Import useAuth

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const { login } = useAuth();  // <-- Get login function from context

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const response = await axios.post("http://localhost:4000/api/v1/admin/login", {
        email,
        password,
      });

      const token = response.data.token;

      if (!token) {
        throw new Error("Token not found in response.");
      }

      const adminUser = {
        role: "admin",
        email, // or from response if available
      };

      // Update auth context with user and token
      login(adminUser, token);

      // You may still store in localStorage if your context does that too,
      // but context's login should handle that internally.

      navigate("/admin/dashboard");
    } catch (error) {
      const msg =
        error.response?.data?.message || error.message || "Login failed. Please try again.";
      setErrorMsg(msg);
    }
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleLogin}>
        <h2 className={styles.title}>Admin Login</h2>
        {errorMsg && <p className={styles.error}>{errorMsg}</p>}

        <InputField
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Enter your email"
          type="email"
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Enter your password"
        />

        <Button type="submit">Login</Button>
      </form>
    </div>
  );
}

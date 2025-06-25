import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import styles from "./AdminLoginDetails.module.css";
import InputField from "../../components/InputField";
import PasswordField from "../../components/PasswordField";
import Button from "../../components/Button";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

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
  
      // 🟢 Match AuthContext expectations
      const adminUser = {
        role: "admin",
        email, // or from response if returned
      };
  
      localStorage.setItem("token", token);          // required by AuthContext
      localStorage.setItem("user", JSON.stringify(adminUser)); // required by AuthContext
  
      // localStorage.setItem("adminAccessToken", token);
  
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

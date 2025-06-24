import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AdminLoginDetails.module.css";
import InputField from "../../components/InputField";
import PasswordField from "../../components/PasswordField";
import Button from "../../components/Button";
import { apiLogin } from "../../services/apiAuth.js";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const res = await apiLogin({ username, password }, "admin");
      localStorage.setItem("adminAccessToken", res.accessToken);
      navigate("/admin/dashboard");
    } catch (error) {
      setErrorMsg(error.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleLogin}>
        <h2 className={styles.title}>Admin Login</h2>
        {errorMsg && <p className={styles.error}>{errorMsg}</p>}

        <InputField
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          placeholder="Enter your username"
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

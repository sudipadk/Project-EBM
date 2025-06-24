import { Link } from "react-router-dom";
import styles from "./Unauthorized.module.css";
import Button from "../components/Button";

export default function Unauthorized() {
  return (
    <div className={styles.container}>
      <h1 className={styles.statusCode}>403</h1>
      <h2 className={styles.title}>Unauthorized Access</h2>
      <p className={styles.description}>
        You do not have permission to view this page.
      </p>
      <Link to="/">
        <Button layout="md" fill="fill">Go to Homepage</Button>
      </Link>
    </div>
  );
}

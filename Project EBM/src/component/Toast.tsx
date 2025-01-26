import { cns } from "../utils/classNames";
import { IconCheckCircle } from "./icons/IconCheckCircle";
import { IconCross } from "./icons/IconCross";
import { IconCrossCircle } from "./icons/IconCrossCircle";
import { IconInvalid } from "./icons/IconInvalid";
import { IconInvalidTriangular } from "./icons/IconInvalidTriangular";
import styles from "./Toast.module.css";

interface ToastProps {
  type: "success" | "fail" | "issue" | "incomplete";
}

export default function Toast({ type = "success" }: ToastProps) {
  const toastData = {
    success: {
      icon: <IconCheckCircle />,
      title: "Successfully Submitted",
      message: "Your file has been successfully submitted",
    },
    fail: {
      icon: <IconCrossCircle />,
      title: "Submission Failed",
      message:
        "Unable to submit your file. Please try again or contact support.",
    },
    issue: {
      icon: <IconInvalidTriangular />,
      title: "Submission Issue",
      message: "There was a problem submitting your file. Please try again.",
    },
    incomplete: {
      icon: <IconInvalid />,
      title: "Submission Incomplete",
      message:
        "Your file submission is in progress. Please wait or try again untill it completes.",
    },
  };

  const { icon, title, message } = toastData[type] || {};

  return (
    <div className={cns(styles.toastContainer, styles[type])}>
      <div className={styles.header}>
        <div className={styles.iconXtitle}>
          {icon}
          <h2>{title}</h2>
        </div>
        <IconCross className={styles.close} />
      </div>
      <p className={styles.message}>{message}</p>
    </div>
  );
}

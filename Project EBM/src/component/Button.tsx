import { cns } from "../utils/classNames";
import styles from "./Button.module.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  layout?: "fit" | "fw" |"xs" |"sm" | "md" | "lg";
  fill?: "fill" | "outline" | "text";
  color?: "primary" | "secondary" | "accent" | "neutral";
  icon?: React.ReactNode;
}

export default function Button({
  className = "",
  layout = "md",
  fill = "fill",
  color = "primary",
  icon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cns(
        styles.btn,
        styles[layout],
        styles[color],
        styles[fill],
        className
      )}
      {...props}
    >
      <div className={styles.inline}>
        {children}
        {icon}
      </div>
    </button>
  );
}

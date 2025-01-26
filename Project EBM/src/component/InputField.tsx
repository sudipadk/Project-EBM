import { cns } from "../utils/classNames";
import styles from "./InputField.module.css";

interface InputFieldProps extends React.HTMLProps<HTMLInputElement> {

    layout?: "fw" | "sm" | "md" | "lg";
    error?: string;
}

export default function InputField({
    className ="",
    layout = "fw",
    error,
    ...props

}: InputFieldProps) {
    return(<div className={styles.inputContainer}>
        <input
         type="text"
         placeholder=""
         className={cns(
                        styles.input,
                        styles[layout],
                        className,
                        error ? styles.error :""
                    )}
                    {...props}
                    />
                    {error ? (
                <span className={styles.errorMessage}>{error}</span>
            ) : (
                ""
            )}
    </div>
)}
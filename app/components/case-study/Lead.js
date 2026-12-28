import styles from "./pieces.module.css";

export function Lead({ children }) {
  return <p className={`body-l ${styles.lead}`}>{children}</p>;
}

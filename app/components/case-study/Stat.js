import styles from "./pieces.module.css";

export function Stat({ value, children }) {
  return (
    <div className={styles.stat}>
      <p className="heading-l">{value}</p>
      <div className="body-m">{children}</div>
    </div>
  );
}

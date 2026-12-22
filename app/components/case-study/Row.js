import styles from "./pieces.module.css";

export function Row({ title, children }) {
  return (
    <div className={styles.row}>
      <h3 className="heading-s">{title}</h3>
      <div className="body-m text-text-secondary">{children}</div>
    </div>
  );
}

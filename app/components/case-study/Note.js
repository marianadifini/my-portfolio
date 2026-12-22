import styles from "./pieces.module.css";

export function Note({ label, children }) {
  return (
    <div className={styles.note}>
      {label ? <p className="label">{label}</p> : null}
      <div className="body-m">{children}</div>
    </div>
  );
}

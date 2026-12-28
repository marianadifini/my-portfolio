import styles from "./pieces.module.css";

export function Note({ label, card = false, children }) {
  return (
    <div className={card ? `${styles.note} ${styles.noteCard}` : styles.note}>
      {label ? <p className="label">{label}</p> : null}
      <div className={card ? "body-m text-text-secondary" : "body-m"}>{children}</div>
    </div>
  );
}

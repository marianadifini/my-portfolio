import styles from "./pieces.module.css";

export function Card({ label, title, children }) {
  return (
    <article className={styles.card}>
      {label ? <p className="label">{label}</p> : null}
      <h3 className="heading-s">{title}</h3>
      {children ? <div className="body-m text-text-secondary">{children}</div> : null}
    </article>
  );
}

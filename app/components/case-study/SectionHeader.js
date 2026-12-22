import styles from "./pieces.module.css";

export function SectionHeader({ label, children }) {
  return (
    <header className={styles.sectionHeader}>
      <span className={styles.rule} aria-hidden="true" />
      {label ? <p className={`label ${styles.sectionLabel}`}>{label}</p> : null}
      <h2 className="heading-m">{children}</h2>
    </header>
  );
}

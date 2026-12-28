import styles from "./pieces.module.css";

export function Meta({ label, value }) {
  return (
    <dl className={styles.meta}>
      <dt className="label">{label}</dt>
      <dd className="body-m">{value}</dd>
    </dl>
  );
}

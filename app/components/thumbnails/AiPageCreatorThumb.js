"use client";

import { ThumbStage } from "./ThumbStage";
import styles from "./AiPageCreatorThumb.module.css";

export function AiPageCreatorThumb() {
  return (
    <ThumbStage label="A page structure is generated and reviewed from top to bottom">
      <div className={styles.tablet} />
      <div className={styles.camera} />
      <div className={styles.screen} />
      <div className={`${styles.block} ${styles.headline}`} />
      <div className={`${styles.block} ${styles.hero}`} />
      <div className={`${styles.block} ${styles.cardLeft}`} />
      <div className={`${styles.block} ${styles.cardRight}`} />
      <div className={`${styles.block} ${styles.lineOne}`} />
      <div className={`${styles.block} ${styles.lineTwo}`} />
      <div className={styles.reviewLine} />
      <div className={styles.reviewed} />
      <div className={styles.marker} />
    </ThumbStage>
  );
}

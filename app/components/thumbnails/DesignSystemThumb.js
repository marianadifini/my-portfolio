"use client";

import { useEffect, useState } from "react";
import { ThumbStage } from "./ThumbStage";
import styles from "./DesignSystemThumb.module.css";

const icons = {
  light: {
    check: "/case-studies/thumbs/checkbox-check-light.svg",
    status: "/case-studies/thumbs/status-check-light.svg",
    chevron: "/case-studies/thumbs/chevron-light.svg",
    underline: "/case-studies/thumbs/tab-underline-light.svg",
  },
  dark: {
    check: "/case-studies/thumbs/checkbox-check-dark.svg",
    status: "/case-studies/thumbs/status-check-dark.svg",
    chevron: "/case-studies/thumbs/chevron-dark.svg",
    underline: "/case-studies/thumbs/tab-underline-dark.svg",
  },
};

export function DesignSystemThumb() {
  const [theme, setTheme] = useState("light");
  const [toggleOn, setToggleOn] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let cancelled = false;
    const timers = [];

    const wait = (ms) =>
      new Promise((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const loop = async () => {
      while (!cancelled) {
        setTheme("light");
        setToggleOn(false);
        await wait(1600);
        if (cancelled) return;
        setToggleOn(true);
        await wait(420);
        if (cancelled) return;
        setTheme("dark");
        await wait(2200);
        if (cancelled) return;
        setToggleOn(false);
        await wait(280);
      }
    };

    loop();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const asset = icons[theme];

  return (
    <ThumbStage label="Qontent design system components switching from light to dark">
      <div className={styles.board} data-theme={theme} data-toggle={toggleOn ? "on" : "off"}>
        <div className={`${styles.cell} ${styles.cellButton}`}>
          <div className={styles.button}>Publish</div>
        </div>
        <div className={`${styles.cell} ${styles.cellToggle}`}>
          <div className={styles.toggle}>
            <div className={styles.knob} />
          </div>
        </div>
        <div className={`${styles.cell} ${styles.cellBadge}`}>
          <div className={styles.badge}>
            <img src={asset.status} alt="" width={16} height={16} />
            <span>Validated</span>
          </div>
        </div>
        <div className={`${styles.cell} ${styles.cellCheckbox}`}>
          <div className={styles.checkbox}>
            <div className={styles.box}>
              <img src={asset.check} alt="" width={8} height={8} />
            </div>
            <span>Primary CTA</span>
          </div>
        </div>
        <div className={`${styles.cell} ${styles.cellDropdown}`}>
          <div className={styles.dropdown}>
            <p>Variation</p>
            <div className={styles.field}>
              <span>Text</span>
              <img src={asset.chevron} alt="" width={16} height={16} />
            </div>
          </div>
        </div>
        <div className={`${styles.cell} ${styles.cellTabs}`}>
          <div className={styles.tabs}>
            <div className={styles.tabOn}>
              Page
              <img src={asset.underline} alt="" width={32} height={3} />
            </div>
            <div className={styles.tab}>SEO</div>
          </div>
        </div>
      </div>
    </ThumbStage>
  );
}

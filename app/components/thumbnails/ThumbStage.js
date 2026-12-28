"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ThumbStage.module.css";

export function ThumbStage({ children, label }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const update = () => {
      setScale(node.clientWidth / 560);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.stage} role="img" aria-label={label}>
      <div className={styles.art} style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

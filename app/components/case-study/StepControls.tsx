"use client";
// The Pause/Play button and the clickable steps under every animation.
import type { CSSProperties } from "react";
import styles from "./StepControls.module.css";

type Props = {
  title: string;
  /** Leave out to show only the Pause/Play button */
  labels?: string[];
  index: number;
  playing: boolean;
  running: boolean;
  duration: number;
  onToggle: () => void;
  onSelect: (index: number) => void;
  layout?: "below" | "side";
};

export function StepControls({ title, labels = [], index, playing, running, duration, onToggle, onSelect, layout = "below" }: Props) {
  return (
    <figcaption className={styles.controls} data-layout={layout}>
      <button type="button" className={styles.toggle} onClick={onToggle}>
        {playing ? "Pause" : "Play"}
        <span className={styles.srOnly}> {title}</span>
      </button>
      {labels.length > 0 && (
        <ol
          className={styles.steps}
          data-running={running}
          style={{ "--count": labels.length, "--duration": `${duration}ms` } as CSSProperties}
        >
          {labels.map((label, i) => (
            <li key={label}>
              <button
                type="button"
                className={styles.step}
                aria-current={i === index ? "step" : undefined}
                onClick={() => onSelect(i)}
              >
                <span className={styles.bar} aria-hidden="true">
                  {i === index && <span key={`${index}-${running}`} className={styles.fill} />}
                </span>
                <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.label}>{label}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </figcaption>
  );
}

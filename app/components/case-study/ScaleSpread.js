"use client";

import { StepControls } from "./StepControls";
import { useSteps } from "./useSteps";
import styles from "./ScaleSpread.module.css";

const tiles = [
  { name: "Edit page", status: "The MVP", mvp: true },
  { name: "Rest of the CMS", status: "Next" },
  { name: "CRM", status: "Next" },
  { name: "DAM", status: "Next" },
  { name: "And more", status: "Next" },
];

export function ScaleSpread() {
  const { ref, index, playing, running, duration, toggle, goTo } = useSteps(
    tiles.map(() => 3600),
  );

  return (
    <figure ref={ref} className={styles.root} aria-label="One page, then the whole tool">
      <div className={styles.row}>
        {tiles.map((tile, i) => (
          <div
            key={tile.name}
            className={styles.tile}
            data-on={i <= index ? "true" : "false"}
            data-mvp={tile.mvp ? "true" : "false"}
          >
            <div className={styles.board} aria-hidden="true">
              {Array.from({ length: 9 }, (_, part) => (
                <span key={part} className={styles.part} />
              ))}
            </div>
            <div>
              <p className={`heading-s ${styles.name}`}>{tile.name}</p>
              <p className={`label ${styles.status}`}>{tile.status}</p>
            </div>
          </div>
        ))}
      </div>
      <StepControls
        title="One page, then the whole tool"
        index={index}
        playing={playing}
        running={running}
        duration={duration}
        onToggle={toggle}
        onSelect={goTo}
      />
    </figure>
  );
}

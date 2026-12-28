"use client";
// A product walkthrough: still screens, with the cursor and the focus ring animated in code.
// All positions are in design pixels of the stage (width × height), so they match Figma 1:1.
import type { CSSProperties } from "react";
import { StepControls } from "./StepControls";
import { useSteps } from "./useSteps";
import styles from "./Walkthrough.module.css";

export type WalkthroughStep = {
  src: string;
  alt: string;
  label: string;
  /** Focus ring: x, y, width, height */
  focus: [number, number, number, number];
  /** Tip of the cursor: x, y. Leave out for no cursor. */
  cursor?: [number, number];
  /** Seconds the step stays on screen */
  dwell: number;
};

type Props = {
  /** Read by screen readers, e.g. "Edit a button, step by step" */
  title: string;
  steps: WalkthroughStep[];
  width?: number;
  height?: number;
  layout?: "below" | "side";
};

export function Walkthrough({ title, steps, width = 1288, height = 776, layout = "side" }: Props) {
  // Each step holds for its dwell time, plus the 700ms the ring needs to get there.
  const { ref, index, playing, running, duration, toggle, goTo } = useSteps<HTMLElement>(
    steps.map((s) => s.dwell * 1000 + 700),
  );
  const step = steps[index];
  const screens = [...new Set(steps.map((s) => s.src))]; // steps that share a screen share one image

  const [x, y, w, h] = step.focus;
  const px = (n: number) => `${(n / width) * 100}%`;
  const py = (n: number) => `${(n / height) * 100}%`;

  return (
    <figure
      ref={ref}
      className={styles.root}
      role="group"
      aria-label={title}
      data-running={running}
      data-layout={layout}
      style={{ "--ratio": width / height } as CSSProperties}
    >
      <div className={styles.frame}>
        {layout === "side" && (
          <StepControls
            title={title}
            labels={steps.map((s) => s.label)}
            index={index}
            playing={playing}
            running={running}
            duration={duration}
            onToggle={toggle}
            onSelect={goTo}
            layout={layout}
          />
        )}
        <div className={styles.viewport}>
          <div
            className={styles.stage}
            style={{ "--fx": (x + w / 2) / width, "--fy": (y + h / 2) / height } as CSSProperties}
          >
            {screens.map((src) => (
              // Plain <img> on purpose: these are pre-sized WebP files that must stay stacked and in sync.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt={src === step.src ? step.alt : ""}
                aria-hidden={src !== step.src}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
                draggable={false}
                className={styles.screen}
                data-active={src === step.src}
              />
            ))}
            <span
              className={styles.ring}
              data-beat={index % 2}
              aria-hidden="true"
              style={{ left: px(x), top: py(y), width: px(w), height: py(h) }}
            />
            {step.cursor && (
              <svg
                className={styles.cursor}
                style={{ left: px(step.cursor[0]), top: py(step.cursor[1]) }}
                viewBox="0 0 30 38"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 3V31L10 24L15 35L20.5 32.6L15.5 21.8H25L3 3Z"
                  fill="#050505"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        </div>

        {layout !== "side" && (
          <StepControls
            title={title}
            labels={steps.map((s) => s.label)}
            index={index}
            playing={playing}
            running={running}
            duration={duration}
            onToggle={toggle}
            onSelect={goTo}
            layout={layout}
          />
        )}
      </div>
    </figure>
  );
}

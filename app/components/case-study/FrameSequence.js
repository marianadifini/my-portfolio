"use client";

import Image from "next/image";
import { StepControls } from "./StepControls";
import { useSteps } from "./useSteps";
import styles from "./FrameSequence.module.css";

export function FrameSequence({
  title,
  steps,
  width,
  height,
  dwell = 1800,
  layout = "side",
}) {
  const { ref, index, playing, running, duration, toggle, goTo } = useSteps(
    steps.map(() => dwell),
  );

  return (
    <figure
      ref={ref}
      className={styles.root}
      role="group"
      aria-label={title}
      data-layout={layout}
      style={{ "--ratio": `${width} / ${height}` }}
    >
      <div className={styles.frame}>
        {layout === "side" && (
          <StepControls
            title={title}
            labels={steps.map((step) => step.label)}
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
          {steps.map((step, i) => (
            <Image
              key={step.src}
              src={step.src}
              alt={step.alt}
              width={width}
              height={height}
              className={styles.screen}
              data-active={i === index ? "true" : "false"}
            />
          ))}
        </div>
        {layout !== "side" && (
          <StepControls
            title={title}
            labels={steps.map((step) => step.label)}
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

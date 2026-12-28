"use client";

import { StepControls } from "./StepControls";
import { useSteps } from "./useSteps";
import styles from "./TokenBoard.module.css";

const groups = [
  {
    label: "Content",
    items: [
      { name: "primary-a", light: "#0f172a", dark: "#f8fafc" },
      { name: "primary-b", light: "#ffffff", dark: "#0a0f1f" },
      { name: "secondary", light: "#334155", dark: "#c5cedb" },
      { name: "tertiary", light: "#64748b", dark: "#94a3b8" },
      { name: "primary-a-static", light: "#0f172a", dark: "#0f172a" },
      { name: "primary-b-static", light: "#ffffff", dark: "#ffffff" },
      { name: "accent", light: "#4f46e5", dark: "#a5abff" },
      { name: "success", light: "#15803d", dark: "#5edb98" },
      { name: "warning", light: "#b45309", dark: "#fbbf24" },
      { name: "error", light: "#dc2626", dark: "#f87171" },
    ],
  },
  {
    label: "Border",
    items: [
      { name: "primary", light: "#0f172a", dark: "#f8fafc" },
      { name: "secondary", light: "#c5cedb", dark: "#64748b" },
      { name: "avatar", light: "#0f172a33", dark: "#f8fafc33" },
      { name: "selector", light: "#eef1f6", dark: "#f8fafc14" },
      { name: "tertiary", light: "#dde3ec", dark: "#f8fafc29" },
      { name: "focus", light: "#c7ccff", dark: "#312e81" },
      { name: "selected", light: "#4f46e5", dark: "#a5abff" },
      { name: "success", light: "#15803d", dark: "#5edb98" },
      { name: "warning", light: "#b45309", dark: "#fbbf24" },
      { name: "error", light: "#dc2626", dark: "#f87171" },
    ],
  },
  {
    label: "Background",
    items: [
      { name: "primary", light: "#ffffff", dark: "#0a0f1f" },
      { name: "secondary", light: "#f8fafc", dark: "#0f172a" },
      { name: "tertiary", light: "#eef1f6", dark: "#1e293b" },
      { name: "accent", light: "#4f46e5", dark: "#6366f1" },
      { name: "field", light: "#0f172a0d", dark: "#f8fafc14" },
      { name: "inverse", light: "#0f172a", dark: "#f8fafc" },
      { name: "accent-low", light: "#e0e3ff", dark: "#312e81" },
      { name: "error-low", light: "#fde0e0", dark: "#7f1d1d" },
      { name: "success-low", light: "#d7f5e4", dark: "#14532d" },
      { name: "warning-low", light: "#fdebc8", dark: "#78350f" },
    ],
  },
  {
    label: "Avatar + illustration",
    items: [
      { name: "avatar 1", light: "#7c3aed", dark: "#7c3aed" },
      { name: "avatar 2", light: "#0f766e", dark: "#0f766e" },
      { name: "avatar 3", light: "#2563eb", dark: "#2563eb" },
      { name: "avatar 4", light: "#db2777", dark: "#db2777" },
      { name: "illustration 1", light: "#c7ccff", dark: "#3730a3" },
      { name: "illustration 2", light: "#fdebc8", dark: "#78350f" },
      { name: "illustration 3", light: "#ccfbf1", dark: "#134e4a" },
    ],
  },
];

const themes = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

export function TokenBoard() {
  const { ref, index, playing, running, duration, toggle, goTo } = useSteps([
    3000, 3000,
  ]);
  const theme = themes[index].id;

  return (
    <figure
      ref={ref}
      className={styles.root}
      aria-label="Color tokens, light and dark"
      data-layout="side"
    >
      <div className={styles.frame}>
        <StepControls
          title="Color tokens, light and dark"
          labels={themes.map((item) => item.label)}
          index={index}
          playing={playing}
          running={running}
          duration={duration}
          onToggle={toggle}
          onSelect={goTo}
          layout="side"
        />
        <div className={styles.board} data-theme={theme}>
          {groups.map((group) => (
            <div key={group.label} className={styles.group}>
              <p className={styles.groupLabel}>{group.label}</p>
              <div className={styles.swatches}>
                {group.items.map((item) => (
                  <div key={item.name} className={styles.swatch}>
                    <span
                      className={styles.chip}
                      style={{ "--swatch": theme === "dark" ? item.dark : item.light }}
                    />
                    <span className={styles.name}>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

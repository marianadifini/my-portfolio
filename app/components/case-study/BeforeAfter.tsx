"use client";
// Before/after slider. Wipes once by itself when it is first seen, then it's the visitor's to drag.
// It is a real range input, so keyboard and screen readers work out of the box.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./BeforeAfter.module.css";

type Props = {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  width: number;
  height: number;
  caption?: string;
};

const START = 100; // 100 = all "before", 0 = all "after"
const REST = 12;   // where the automatic sweep ends
const WAIT = 1000;
const SWEEP = 1400;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export function BeforeAfter({ before, after, width, height, caption }: Props) {
  const root = useRef<HTMLElement>(null);
  const touched = useRef(false);
  const [pos, setPos] = useState(START);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPos(50);
      return;
    }
    let frame = 0;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      timer = setTimeout(() => {
        const t0 = performance.now();
        const tick = (now: number) => {
          if (touched.current) return;
          const t = Math.min(1, Math.max(0, (now - t0) / SWEEP));
          setPos(START + (REST - START) * easeInOut(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      }, WAIT);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <figure ref={root} className={styles.root}>
      <div className={styles.stage} style={{ "--pos": pos, aspectRatio: `${width} / ${height}` } as CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after.src} alt={after.alt} width={width} height={height} loading="lazy" draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.before} src={before.src} alt={before.alt} width={width} height={height} loading="lazy" draggable={false} />
        <span className={styles.line} aria-hidden="true"><span className={styles.knob} /></span>
        <input
          className={styles.range}
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(pos)}
          aria-label="Compare before and after"
          aria-valuetext={`${Math.round(pos)}% before, ${100 - Math.round(pos)}% after`}
          onPointerDown={() => { touched.current = true; }}
          onChange={(e) => { touched.current = true; setPos(Number(e.target.value)); }}
        />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}

"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Loops through steps while the element is on screen.
 * Never starts by itself for people who asked for less motion.
 * @param durations how long each step lasts, in milliseconds, movement included
 */
export function useSteps<T extends HTMLElement>(durations: number[]) {
  const ref = useRef<T>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const running = playing && inView;
  const duration = durations[index];
  const count = durations.length;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), duration);
    return () => clearTimeout(timer);
  }, [running, index, duration, count]);

  const toggle = useCallback(() => setPlaying((p) => !p), []);
  const goTo = useCallback((i: number) => {
    setPlaying(false);
    setIndex(i);
  }, []);

  return { ref, index, playing, running, duration, toggle, goTo };
}

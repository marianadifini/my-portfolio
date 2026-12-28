"use client";
// Page-load intro: a vermilion square pops onto a blank page, wobbles, melts into a circle,
// then glides smoothly into place as the full stop after the name. The rest of the header fades in.
//
// Markup it expects (data attributes, so it works with any styling):
//   <header ref={ref} data-intro="pending">
//     <nav data-intro-fade> … <span data-intro-dot /> … </nav>
//     <h1>
//       <span data-intro-mask><span>Mariana</span></span>{" "}
//       <span data-intro-mask><span><em>Difini</em></span></span>
//       <span data-intro-period />          ← the dot (border-radius: 50%)
//     </h1>
//     <div data-intro-fade> … </div>
//   </header>
// See intro.css for the CSS it needs (hides content while data-intro="pending").
import { useEffect, useRef } from "react";

const S = 120; // size of the square in px
const T = { pop: 0, melt: 800, travel: 1650, land: 2950 }; // timeline in ms
const spring = "cubic-bezier(.34,1.56,.64,1)"; // small dots popping in
const smooth = "cubic-bezier(.65,0,.35,1)";    // the melt
const out = "cubic-bezier(.22,1,.36,1)";       // fades and rises
const glide = "cubic-bezier(.65,.05,.25,1)";   // slow start, long soft landing
const SESSION_KEY = "intro-played";

const at = (x: number, y: number, s = 1, r = 0, sx = 1, sy = 1) =>
  `translate(${x}px,${y}px) scale(${sx},${sy}) rotate(${r}deg) scale(${s})`;

export function useSquareToDot<E extends HTMLElement>({ oncePerSession = true } = {}) {
  const ref = useRef<E>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const done = () => { root.dataset.intro = "done"; };

    const period = root.querySelector<HTMLElement>("[data-intro-period]");
    let seen = false;
    try { seen = oncePerSession && sessionStorage.getItem(SESSION_KEY) === "1"; } catch {}
    if (!period || seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { done(); return; }

    const running: Animation[] = [];
    const anim = (el: Element, frames: Keyframe[], opts: KeyframeAnimationOptions) => {
      const a = el.animate(frames, { fill: "both", ...opts });
      running.push(a);
      return a;
    };

    const accent = getComputedStyle(root).getPropertyValue("--color-accent").trim() || "#ff4d1c";
    const blob = document.createElement("div");
    Object.assign(blob.style, {
      position: "fixed", left: "0", top: "0", width: `${S}px`, height: `${S}px`,
      background: accent, pointerEvents: "none", zIndex: "100", opacity: "0",
    });
    document.body.appendChild(blob);
    let cancelled = false;

    const start = () => {
      if (cancelled) return;
      const r = period.getBoundingClientRect();
      const cx = innerWidth / 2 - S / 2, cy = innerHeight / 2 - S / 2;
      const k = r.width / S;
      const tx = r.left + r.width / 2 - S / 2, ty = r.top + r.height / 2 - S / 2;
      blob.style.opacity = "1";

      // 1 · a square pops onto the blank page
      anim(blob, [
        { transform: at(cx, cy, 0, -30), borderRadius: "0px" },
        { transform: at(cx, cy, 1.12, 6), borderRadius: "0px", offset: 0.7 },
        { transform: at(cx, cy, 1, 0), borderRadius: "0px" },
      ], { duration: 650, delay: T.pop, easing: out });

      // 2 · wobble (friction) → melt into a circle (flow)
      anim(blob, [
        { transform: at(cx, cy, 1, 0), borderRadius: "0px" },
        { transform: at(cx, cy, 1, -8, 1.08, 0.92), borderRadius: "6px", offset: 0.2 },
        { transform: at(cx, cy, 1, 45, 0.92, 1.08), borderRadius: "40px", offset: 0.55 },
        { transform: at(cx, cy, 1, 90, 1.05, 0.95), borderRadius: "60px", offset: 0.8 },
        { transform: at(cx, cy, 1, 90), borderRadius: "60px" },
      ], { duration: 900, delay: T.melt, easing: smooth, fill: "forwards" });

      // 3 · one continuous glide: it shrinks as it travels and settles into the period
      anim(blob, [
        { transform: at(cx, cy, 1, 90), borderRadius: "60px" },
        { transform: at(tx, ty, k, 90), borderRadius: "60px" },
      ], { duration: 1300, delay: T.travel, easing: glide, fill: "forwards" });
      anim(blob, [{ opacity: 1 }, { opacity: 0 }], { duration: 1, delay: T.land });

      // the name rises while the dot travels
      root.querySelectorAll("[data-intro-mask] > *").forEach((e, i) =>
        anim(e, [{ transform: "translateY(110%)" }, { transform: "none" }],
          { duration: 800, delay: T.travel + 250 + i * 120, easing: out }));

      // the real period takes over
      anim(period, [{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: T.land });

      // everything else settles in; the small dots pop one by one
      root.querySelectorAll("[data-intro-fade]").forEach((e, i) =>
        anim(e, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
          { duration: 700, delay: T.land + 150 + i * 150, easing: out }));
      root.querySelectorAll("[data-intro-dot]").forEach((e, i) =>
        anim(e, [{ transform: "scale(0)" }, { transform: "scale(1)" }],
          { duration: 550, delay: T.land + 400 + i * 130, easing: spring }));

      done(); // the animations' fill holds every start state from here
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
      Promise.all(running.map(a => a.finished)).then(() => blob.remove()).catch(() => {});
    };

    // wait for fonts so the dot lands exactly on the period (max 1.5s)
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))])
      .then(() => requestAnimationFrame(start));

    return () => { cancelled = true; running.forEach(a => a.cancel()); blob.remove(); done(); };
  }, [oncePerSession]);

  return ref;
}

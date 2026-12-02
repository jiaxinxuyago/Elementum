// ===================================================================
// ELEMENTUM · motion helpers (motion pass, 2026-12-02; dev only behind DP2)
// ===================================================================
// The app's motion has one rhythm: things arrive on EASE_OUT and leave a
// little faster on EASE_IN. Two helpers carry it where CSS alone cannot:
//   replay(el, frames)  plays a short enter on an element that stays mounted
//                       while its content changes (a card pager, a toggle)
//   useLinger(value)    keeps an overlay's content on screen for the length
//                       of its exit, so it can leave instead of vanishing
// Both do nothing outside the design pass and under reduced motion.
import { useEffect, useState } from 'react';
import { DP2 } from '../designPass.js';

export const MOTION = DP2;
export const EASE_OUT = 'cubic-bezier(.22,1,.36,1)';
export const EASE_IN = 'cubic-bezier(.4,0,.8,.4)';
export const EXIT_MS = 200;

export const stillMotion = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function replay(el, frames, opts = {}) {
  if (!MOTION || !el || typeof el.animate !== 'function' || stillMotion()) return null;
  return el.animate(frames, { duration: 300, easing: EASE_OUT, ...opts });
}

// [shown, leaving]: `shown` is the value to draw (the last one, while it leaves),
// `leaving` is true for the length of the exit. Pair it with the `mo-leave` class.
export function useLinger(value, ms = EXIT_MS) {
  const on = MOTION && !stillMotion();
  const [held, setHeld] = useState(value);
  if (on && value && value !== held) setHeld(value);
  useEffect(() => {
    if (!on || value || !held) return undefined;
    const t = setTimeout(() => setHeld(null), ms);
    return () => clearTimeout(t);
  }, [on, value, held, ms]);
  if (!on) return [value, false];
  return [value || held, !value && !!held];
}

// Lets an overlay leave before its owner unmounts it: marks the root `mo-leave`
// (motion.css plays the exit), tells anything inside that listens, then runs `done`.
export function leaveThen(el, done, ms = EXIT_MS) {
  if (!MOTION || !el || stillMotion()) { done(); return; }
  if (el.classList.contains('mo-leave')) return;
  el.classList.add('mo-leave');
  el.dispatchEvent(new CustomEvent('mo-leave'));
  setTimeout(done, ms);
}

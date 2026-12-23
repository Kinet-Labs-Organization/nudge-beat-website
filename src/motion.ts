import { useEffect, useRef, useState } from 'react';

export const prefersLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Counts from the last value to the new one. Jumps straight there if the visitor asked for less motion. */
export function useCount(target: number, ms = 550) {
  const [value, setValue] = useState(target);
  const shown = useRef(target);
  useEffect(() => {
    const from = shown.current;
    if (from === target) return;
    const began = performance.now();
    const length = prefersLessMotion() ? 0 : ms;
    let frame = 0;
    const step = (now: number) => {
      const t = length ? Math.min(Math.max((now - began) / length, 0), 1) : 1;
      shown.current = Math.round(from + (target - from) * (1 - (1 - t) ** 3));
      setValue(shown.current);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, ms]);
  return value;
}

/* Copied from sabiride/src/lib/motion.js (Sabi Ride design). Keep in sync with that file. */
import { useEffect, useRef, useState } from 'react';

export const fmt = (n) => Math.round(n).toLocaleString('en-NG');

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Promise-based delay that rejects with AbortError when `signal` aborts. */
export function sleep(ms, signal) {
  const wait = prefersReducedMotion() ? Math.min(ms, 400) : ms;
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'));
    const id = setTimeout(resolve, wait);
    signal?.addEventListener('abort', () => {
      clearTimeout(id);
      reject(new DOMException('Aborted', 'AbortError'));
    }, { once: true });
  });
}

/** Eased number animation; calls onUpdate each frame, resolves at the end. */
export function animateNumber(from, to, ms, onUpdate, signal) {
  return new Promise((resolve) => {
    if (prefersReducedMotion()) { onUpdate(to); return resolve(); }
    const t0 = performance.now();
    const frame = (t) => {
      if (signal?.aborted) return resolve();
      const p = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      onUpdate(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(frame); else resolve();
    };
    requestAnimationFrame(frame);
  });
}

/** True while the element is at least `threshold` visible. */
export function useInView(ref, { threshold = 0.25, once = false } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) io.disconnect();
      } else if (!once) {
        setInView(false);
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, once]);
  return inView;
}

/**
 * Runs `body(sleep)` over and over while `active` is true.
 * Stops (and aborts pending sleeps) when inactive or unmounted.
 */
export function useLoop(active, body) {
  const bodyRef = useRef(body);
  bodyRef.current = body;
  useEffect(() => {
    if (!active) return undefined;
    const ctl = new AbortController();
    const s = (ms) => sleep(ms, ctl.signal);
    (async () => {
      try {
        while (!ctl.signal.aborted) await bodyRef.current(s, ctl.signal);
      } catch (err) {
        if (err.name !== 'AbortError') throw err;
      }
    })();
    return () => ctl.abort();
  }, [active]);
}

/** Counts up from 0 to `to` the first time the element scrolls into view. */
export function useCountUp(to, ms = 1800) {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.6, once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    const ctl = new AbortController();
    animateNumber(0, to, ms, setValue, ctl.signal);
    return () => ctl.abort();
  }, [seen, to, ms]);
  return [ref, value];
}

/** Range input fill: percentage for the `--p` CSS variable. */
export const rangePct = (value, min, max) => `${((value - min) / (max - min)) * 100}%`;

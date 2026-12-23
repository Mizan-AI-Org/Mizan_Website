import { useEffect, useRef, useState } from 'react';

/**
 * Plays a short sequence once: returns how many steps are visible.
 * Restarts when `key` changes, waits until `ref` is on screen, and shows
 * everything at once under reduced motion.
 */
export function useSteps(key: string, delays: number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [state, setState] = useState({ key, n: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setSeen(true);
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState({ key, n: delays.length });
      return;
    }
    setState({ key, n: 0 });
    let at = 0;
    const timers = delays.map((d, i) => {
      at += d;
      return window.setTimeout(() => setState({ key, n: i + 1 }), at);
    });
    return () => timers.forEach(window.clearTimeout);
    // delays are constant per key
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, seen]);

  return { ref, n: state.key === key ? state.n : 0 };
}

import { useEffect, useSyncExternalStore } from 'react';

/**
 * One shared clock for the hero story, so the phone and the laptop move together.
 * Steps: 0 brief · 1 photo proof · 2 confirmed · 3 voice note · 4 routed · 5 resolved · 6 hold.
 * It only ticks while the hero is on screen and the tab is visible; under reduced motion it
 * rests on the final step.
 */
export const STORY_STEPS = 7;
const STEP_MS = 2300;

let step = 0;
let timer: number | undefined;
let inView = true;
const listeners = new Set<() => void>();

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function emit() {
  listeners.forEach((l) => l());
}

function sync() {
  const shouldRun = listeners.size > 0 && inView && !document.hidden && !reduced();
  if (shouldRun && timer === undefined) {
    timer = window.setInterval(() => {
      step = (step + 1) % STORY_STEPS;
      emit();
    }, STEP_MS);
  } else if (!shouldRun && timer !== undefined) {
    window.clearInterval(timer);
    timer = undefined;
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', sync);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  sync();
  return () => {
    listeners.delete(listener);
    sync();
  };
}

export function useStoryStep(): number {
  return useSyncExternalStore(
    subscribe,
    () => (reduced() ? STORY_STEPS - 1 : step),
    () => STORY_STEPS - 1,
  );
}

/** Pause the story while the element is off screen. */
export function useStoryVisibility(ref: React.RefObject<Element | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

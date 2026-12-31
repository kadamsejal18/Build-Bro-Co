import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Returns true if the user prefers reduced motion.
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Shared architectural easing curves for GSAP.
 */
export const EASE = {
  smooth: 'power3.out',
  cinematic: 'power4.out',
  linear: 'none',
} as const;

/**
 * Animates a numeric counter element from 0 to its target value when scrolled into view.
 */
export const animateStatCounter = (
  el: HTMLElement,
  target: number,
  suffix = '',
  duration = 1.6
) => {
  if (prefersReducedMotion()) {
    el.textContent = `${target}${suffix}`;
    return;
  }

  const obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      once: true,
    },
    onUpdate: () => {
      el.textContent = `${Math.round(obj.val)}${suffix}`;
    },
  });
};

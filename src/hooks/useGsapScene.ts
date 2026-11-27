import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from '../animations/gsapAnimations';

/**
 * Runs GSAP setup scoped to a component and reverts every tween and ScrollTrigger on unmount.
 * `setup` receives a gsap.matchMedia instance so scenes can branch for desktop / mobile / reduced motion.
 */
export function useGsapScene(
  scope: RefObject<HTMLElement | null>,
  setup: (mm: gsap.MatchMedia, root: HTMLElement) => void | (() => void),
  deps: unknown[] = [],
) {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    const ctx = gsap.context(() => setup(mm, root), root); // returned cleanup runs on revert
    return () => {
      mm.revert();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

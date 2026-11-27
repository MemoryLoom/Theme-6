import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.defaults({ ease: 'power3.out' });

export { gsap, ScrollTrigger };

/** Shared breakpoints for gsap.matchMedia — desktop gets the full choreography, mobile a lighter cut. */
export const MEDIA = {
  desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 899px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
} as const;

export const EASE = {
  film: 'power2.inOut',
  silk: 'expo.out',
  soft: 'sine.inOut',
} as const;

/** Rise-in for split headings (words inside .split-line masks). */
export function revealWords(
  target: gsap.TweenTarget,
  vars: gsap.TweenVars = {},
): gsap.core.Tween {
  return gsap.fromTo(
    target,
    { yPercent: 115, rotate: 2 },
    { yPercent: 0, rotate: 0, duration: 1.4, ease: EASE.silk, stagger: 0.06, ...vars },
  );
}

/** Fade + lift used for supporting copy. */
export function fadeUp(target: gsap.TweenTarget, vars: gsap.TweenVars = {}) {
  return gsap.fromTo(
    target,
    { autoAlpha: 0, y: 28 },
    { autoAlpha: 1, y: 0, duration: 1.2, ease: EASE.silk, stagger: 0.12, ...vars },
  );
}

/** One-shot reveal when an element scrolls into view. */
export function revealOnScroll(
  trigger: Element,
  targets: gsap.TweenTarget,
  kind: 'words' | 'fade' = 'fade',
  start = 'top 80%',
) {
  const vars = { scrollTrigger: { trigger, start, once: true } };
  return kind === 'words' ? revealWords(targets, vars) : fadeUp(targets, vars);
}

/** Slow drift of a photograph against its frame. */
export function parallax(img: Element, trigger: Element, amount = 12) {
  return gsap.fromTo(
    img,
    { yPercent: -amount / 2 },
    {
      yPercent: amount / 2,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true },
    },
  );
}

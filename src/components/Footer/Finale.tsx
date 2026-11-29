import { useRef } from 'react';
import { MEDIA, gsap } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { Picture } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

/** Closing frame — the sunset temple again (a film bookend) and the final words. */
export function Finale() {
  const root = useRef<HTMLElement>(null);

  useGsapScene(root, (mm, el) => {
    const words = el.querySelectorAll('[data-final] .split-word');
    const build = (endDistance: string, scrub: number) => {
      gsap.set(words, { yPercent: 115 });
      gsap.set('[data-names], [data-date]', { autoAlpha: 0, y: 20 });
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: el.querySelector('[data-stage]'), start: 'top top', end: endDistance, pin: true, scrub, anticipatePin: 1 },
        })
        .fromTo('[data-stage] img', { scale: 1.3 }, { scale: 1, duration: 0.6, ease: 'power1.out' }, 0)
        .to(words, { yPercent: 0, stagger: 0.015, duration: 0.18, ease: 'power3.out' }, 0.08)
        .to('[data-names]', { autoAlpha: 1, y: 0, duration: 0.14 }, 0.26)
        .to('[data-date]', { autoAlpha: 1, y: 0, duration: 0.14 }, 0.34)
        .to({}, { duration: 0.2 });
    };
    mm.add(MEDIA.desktop, () => build('+=110%', 0.85));
    mm.add(MEDIA.mobile, () => build('+=65%', 0.35));
  });

  return (
    <footer ref={root} className="relative bg-teak" aria-label="Closing">
      <div data-stage className="relative h-[100svh] overflow-hidden">
        <Picture
          photo={wedding.photos.finale}
          alt="Guruvayur temple glowing at dusk"
          position="50% 42%"
          className="photo-cover will-change-transform"
          style={{ filter: 'saturate(1.04) contrast(1.05)' }}
        />
        <div className="vignette absolute inset-0" />
        <div className="absolute inset-0 bg-teak/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_50%,rgba(20,12,8,.6),transparent)]" />

        <div data-copy className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory">
          <SplitText as="p" data-final text="Your Presence Will|Make Our Day Special" className="display photo-text text-[clamp(2.4rem,6vw,5.6rem)]" />
          <p data-names className="display photo-text mt-10 text-[clamp(1.8rem,3.4vw,3rem)] italic text-brass-soft">
            {wedding.bride.name} &amp; {wedding.groom.name}
          </p>
          <p data-date className="eyebrow mt-5 text-kasavu/80">{wedding.dateDisplay}</p>
        </div>
      </div>

      <div className="flex flex-col items-center bg-black px-6 pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] pt-8 text-center text-kasavu/65 md:pb-10">
        <p className="text-[0.78rem] tracking-wide">
          Need an invitation website like this? DM{' '}
          <a
            href={wedding.creditsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brass-soft underline decoration-brass/40 underline-offset-4 transition-colors hover:text-ivory"
          >
            @memory_loom.in
          </a>
        </p>
      </div>
    </footer>
  );
}

import { useRef } from 'react';
import { MEDIA, gsap } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { LampMark } from '../ui/Ornament';
import { Picture } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

/**
 * Scene 3 — the emotional highlight.
 * A temple-doorway arch opens onto the brass kalyana mandapam, then the announcement is written across it.
 */
export function Announcement() {
  const root = useRef<HTMLElement>(null);

  useGsapScene(root, (mm, el) => {
    const lead = el.querySelectorAll('[data-lead] .split-word');
    const names = el.querySelectorAll('[data-names] .split-word');

    const build = (arch: string, archOpen: string, endDistance: string, scrub: number) => {
      gsap.set(lead, { yPercent: 115 });
      gsap.set(names, { yPercent: 115 });
      gsap.set('[data-married]', { autoAlpha: 0, y: 14, scale: 0.96 });
      gsap.set('[data-date], [data-mal], [data-lamp]', { autoAlpha: 0, y: 16 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: endDistance, pin: true, scrub, anticipatePin: 1 },
      });
      tl.fromTo('[data-arch]', { clipPath: arch }, { clipPath: archOpen, duration: 0.38, ease: 'power2.inOut' }, 0.04)
        .fromTo('[data-arch] img', { scale: 1.3 }, { scale: 1.02, duration: 0.48, ease: 'power2.out' }, 0.04)
        .to('[data-chapter]', { autoAlpha: 0, y: -24, duration: 0.12 }, 0.04)
        .fromTo('[data-shade]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.3)
        .to('[data-lamp]', { autoAlpha: 1, y: 0, duration: 0.08 }, 0.38)
        .to(lead, { yPercent: 0, stagger: 0.012, duration: 0.12, ease: 'power3.out' }, 0.4)
        .to('[data-mal]', { autoAlpha: 1, y: 0, duration: 0.08 }, 0.48)
        .to(names, { yPercent: 0, stagger: 0.03, duration: 0.14, ease: 'power3.out' }, 0.53)
        .to('[data-married]', { autoAlpha: 1, y: 0, scale: 1, duration: 0.16, ease: 'power2.out' }, 0.66)
        .to('[data-date]', { autoAlpha: 1, y: 0, duration: 0.08 }, 0.78)
        .to({}, { duration: 0.15 });
    };

    mm.add(MEDIA.desktop, () =>
      build('inset(20% 37% 14% 37% round 400px 400px 0px 0px)', 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', '+=230%', 0.85),
    );
    mm.add(MEDIA.mobile, () =>
      build('inset(16% 10% 12% 10% round 240px 240px 0px 0px)', 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', '+=120%', 0.35),
    );
    mm.add(MEDIA.reduced, () => gsap.set('[data-chapter]', { autoAlpha: 0 }));
  });

  return (
    <section ref={root} id="announcement" className="relative h-[100svh] overflow-hidden bg-teak" aria-label="Wedding announcement">
      <div data-chapter className="absolute inset-x-0 top-[6svh] z-10 text-center sm:top-[8svh]">
        <p className="eyebrow text-[0.62rem] text-brass sm:text-[0.7rem]">Chapter II · The Celebration</p>
      </div>

      <div data-arch className="absolute inset-0 overflow-hidden will-change-[clip-path]">
        <Picture
          photo={wedding.photos.announcement}
          alt="The brass-pillared kalyana mandapam with a nilavilakku lit at its centre"
          position="50% 68%"
          className="photo-cover will-change-transform"
          style={{ filter: 'saturate(0.95) contrast(1.05)' }}
        />
        <div data-shade className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,12,8,.55),rgba(20,12,8,.86))]" />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center text-ivory sm:px-6">
        <div data-lamp className="mb-4 text-brass-soft sm:mb-6">
          <LampMark size={22} />
        </div>
        <SplitText as="p" data-lead text="Two Souls, One Beautiful Journey" className="display text-[clamp(1.4rem,3.4vw,2.6rem)] italic text-brass-soft" />
        <p data-mal lang="ml" className="mt-2.5 font-mal text-sm tracking-[0.18em] text-kasavu/75 sm:mt-4">ശുഭ വിവാഹം</p>
        <h2 data-names className="display mt-5 text-[clamp(3.15rem,11.5vw,11rem)] sm:mt-8">
          <SplitText text={`${wedding.bride.name}|&|${wedding.groom.name}`} lineClassName="dk:inline-block dk:px-[0.1em]" />
        </h2>
        <p data-married className="mt-6 font-body text-[0.65rem] uppercase tracking-[0.26em] text-kasavu sm:mt-10 sm:text-sm sm:tracking-[0.42em]">
          We are getting married
        </p>
        <p data-date className="display mt-5 text-xl tracking-[0.16em] text-brass-soft sm:mt-8 sm:text-3xl">
          {wedding.dateShort}
        </p>
      </div>
    </section>
  );
}

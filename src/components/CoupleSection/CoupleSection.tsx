import { useRef } from 'react';
import { MEDIA, gsap, revealOnScroll } from '../../animations/gsapAnimations';
import { wedding, type Person } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { Divider } from '../ui/Ornament';
import { Picture, PhotoPlaceholder } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

function Portrait({ person, align }: { person: Person; align: 'left' | 'right' }) {
  return (
    <article data-person className={`relative ${align === 'right' ? 'dk:text-right' : ''}`}>
      <div data-portrait className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px]">
        <div data-portrait-inner className="absolute inset-[-8%_0]">
          {person.photo ? (
            <Picture photo={person.photo} alt={person.fullName} sizes="(min-width: 900px) 34vw, 90vw" className="photo-cover" />
          ) : (
            <PhotoPlaceholder label={`${person.role} photograph`} className="h-full w-full" />
          )}
        </div>
      </div>
      <div className="mt-10">
        <p data-c className="eyebrow text-laterite">The {person.role}</p>
        <h3 data-c className="display mt-4 text-[clamp(2.8rem,5vw,4.6rem)] text-ink">{person.fullName}</h3>
        <p data-c className={`mt-5 max-w-md text-[1rem] font-light leading-relaxed text-ink/70 ${align === 'right' ? 'dk:ml-auto' : ''}`}>
          {person.intro}
        </p>
        <div data-c className="mt-6 border-t border-ink/15 pt-5 text-[0.9rem] leading-relaxed text-ink/80">
          <p className="font-display text-lg italic">{person.parents}</p>
          <p className="mt-1 text-ink/55">{person.family}</p>
        </div>
      </div>
    </article>
  );
}

/** Editorial couple introduction on kasavu ivory — the film's change of light from temple dusk to daylight. */
export function CoupleSection() {
  const root = useRef<HTMLElement>(null);

  useGsapScene(root, (mm, el) => {
    revealOnScroll(el, el.querySelectorAll('[data-head] .split-word'), 'words', 'top 75%');
    revealOnScroll(el, el.querySelectorAll('[data-head-sub]'), 'fade', 'top 70%');

    gsap.utils.toArray<HTMLElement>('[data-person]', el).forEach((person) => {
      const frame = person.querySelector('[data-portrait]')!;
      gsap.fromTo(frame, { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut',
        scrollTrigger: { trigger: person, start: 'top 80%', once: true },
      });
      revealOnScroll(person, person.querySelectorAll('[data-c]'), 'fade', 'top 45%');
    });

    mm.add(MEDIA.desktop, () => {
      gsap.utils.toArray<HTMLElement>('[data-portrait-inner]', el).forEach((inner) =>
        gsap.fromTo(inner, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: inner, start: 'top bottom', end: 'bottom top', scrub: true } }),
      );
      gsap.fromTo('[data-groom-col]', { y: 120 }, { y: -60, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('[data-amp]', { rotate: -8, scale: 0.9 }, { rotate: 4, scale: 1.05, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });

  return (
    <section ref={root} id="couple" className="relative overflow-hidden bg-ivory px-5 py-20 text-ink sm:px-6 dk:px-[7vw] dk:py-40" aria-label="The couple">
      <header className="mx-auto mb-14 max-w-2xl text-center dk:mb-28">
        <p data-head-sub className="eyebrow text-laterite">Chapter III · Two Families</p>
        <SplitText as="h2" data-head text="The Bride|& The Groom" className="display mt-5 text-[clamp(2.6rem,6vw,5.8rem)] dk:mt-6" />
        <Divider className="mt-6 text-brass dk:mt-8" />
      </header>

      <div className="relative grid gap-16 dk:grid-cols-12 dk:gap-0">
        <div className="dk:col-span-5">
          <Portrait person={wedding.bride} align="left" />
        </div>
        <div data-amp className="pointer-events-none hidden select-none items-start justify-center pt-[18vh] dk:col-span-2 dk:flex" aria-hidden="true">
          <span className="display text-[9vw] italic text-brass/70">&</span>
        </div>
        <div data-groom-col className="dk:col-span-5 dk:mt-[22vh]">
          <Portrait person={wedding.groom} align="right" />
        </div>
      </div>
    </section>
  );
}

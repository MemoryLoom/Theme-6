import { useRef } from 'react';
import { MEDIA, gsap, revealOnScroll } from '../../animations/gsapAnimations';
import { wedding, type Person } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { Divider } from '../ui/Ornament';
import { Picture, PhotoPlaceholder } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

function Portrait({ person, align }: { person: Person; align: 'left' | 'right' }) {
  return (
    <article data-person className={`relative text-center dk:text-left ${align === 'right' ? 'dk:text-right' : ''}`}>
      <div
        data-portrait
        className="relative mx-auto aspect-[3/4] w-full max-w-[360px] overflow-hidden rounded-t-[999px] rounded-b-2xl border-2 border-brass/40 bg-kasavu p-1.5 shadow-[0_28px_60px_-22px_rgba(42,29,21,0.32)] dk:max-w-none dk:rounded-b-none dk:p-2"
      >
        <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-xl dk:rounded-b-none">
          <div data-portrait-inner className="absolute inset-[-8%_0]">
            {person.photo ? (
              <Picture photo={person.photo} alt={person.fullName} sizes="(min-width: 900px) 34vw, 88vw" className="photo-cover" />
            ) : (
              <PhotoPlaceholder label={`${person.role} photograph`} className="h-full w-full" />
            )}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-teak/35 to-transparent" />
        </div>
      </div>
      <div className="mt-7 dk:mt-10">
        <p data-c className="eyebrow text-laterite">The {person.role}</p>
        <h3 data-c className="display mt-3 text-[clamp(2.5rem,5vw,4.6rem)] text-ink dk:mt-4">{person.fullName}</h3>
        <p data-c className={`mx-auto mt-4 max-w-md text-[0.96rem] font-light leading-relaxed text-ink/75 dk:mx-0 dk:mt-5 dk:text-[1rem] ${align === 'right' ? 'dk:ml-auto' : ''}`}>
          {person.intro}
        </p>
        <div data-c className="mx-auto mt-5 max-w-sm border-t border-ink/15 pt-4 text-[0.9rem] leading-relaxed text-ink/80 dk:mx-0 dk:mt-6 dk:max-w-none dk:pt-5">
          <p className="font-display text-lg italic">{person.parents}</p>
          <p className="mt-1 text-ink/60">{person.family}</p>
        </div>
      </div>
    </article>
  );
}

/** Editorial couple introduction on kasavu ivory — the film's change of light from temple dusk to daylight. */
export function CoupleSection() {
  const root = useRef<HTMLElement>(null);

  useGsapScene(root, (mm, el) => {
    revealOnScroll(el, el.querySelectorAll('[data-head] .split-word'), 'words', 'top 78%');
    revealOnScroll(el, el.querySelectorAll('[data-head-sub]'), 'fade', 'top 75%');

    gsap.utils.toArray<HTMLElement>('[data-person]', el).forEach((person) => {
      const frame = person.querySelector('[data-portrait]')!;
      gsap.fromTo(frame, { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut',
        scrollTrigger: { trigger: person, start: 'top 84%', once: true },
      });
      revealOnScroll(person, person.querySelectorAll('[data-c]'), 'fade', 'top 72%');
    });

    mm.add(MEDIA.desktop, () => {
      gsap.utils.toArray<HTMLElement>('[data-portrait-inner]', el).forEach((inner) =>
        gsap.fromTo(inner, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: inner, start: 'top bottom', end: 'bottom top', scrub: true } }),
      );
      gsap.fromTo('[data-groom-col]', { y: 120 }, { y: -60, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('[data-amp]', { rotate: -8, scale: 0.9 }, { rotate: 4, scale: 1.05, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    mm.add(MEDIA.mobile, () => {
      gsap.utils.toArray<HTMLElement>('[data-portrait-inner]', el).forEach((inner) =>
        gsap.fromTo(inner, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: inner, start: 'top bottom', end: 'bottom top', scrub: true } }),
      );
    });
  });

  return (
    <section ref={root} id="couple" className="relative overflow-hidden bg-ivory px-5 py-20 text-ink sm:px-6 dk:px-[7vw] dk:py-40" aria-label="The couple">
      <header className="mx-auto mb-12 max-w-2xl text-center dk:mb-28">
        <p data-head-sub className="eyebrow text-laterite">Chapter III · Two Families</p>
        <SplitText as="h2" data-head text="The Bride|& The Groom" className="display mt-4 text-[clamp(2.5rem,6vw,5.8rem)] dk:mt-6" />
        <Divider className="mt-5 text-brass dk:mt-8" />
      </header>

      <div className="relative grid gap-10 dk:grid-cols-12 dk:gap-0">
        <div className="dk:col-span-5">
          <Portrait person={wedding.bride} align="left" />
        </div>

        {/* Mobile ornamental ampersand divider between Bride and Groom */}
        <div className="flex items-center justify-center gap-4 py-1 dk:hidden" aria-hidden="true">
          <span className="h-px w-16 bg-brass/45" />
          <span className="display flex h-11 w-11 items-center justify-center rounded-full border border-brass/45 bg-kasavu text-2xl italic text-laterite shadow-sm">&amp;</span>
          <span className="h-px w-16 bg-brass/45" />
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

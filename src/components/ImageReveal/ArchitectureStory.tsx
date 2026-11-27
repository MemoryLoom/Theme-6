import { useRef } from 'react';
import { MEDIA, gsap, revealOnScroll } from '../../animations/gsapAnimations';
import { wedding } from '../../config/weddingData';
import { useGsapScene } from '../../hooks/useGsapScene';
import { Picture } from '../ui/Picture';
import { SplitText } from '../ui/SplitText';

/**
 * Scene 2 — Temple architecture.
 * Desktop: a pinned horizontal reel; each photograph opens with a clip-path reveal and drifts inside its frame.
 * Mobile: the same frames stacked vertically with lighter reveals — no horizontal overflow.
 */
export function ArchitectureStory() {
  const root = useRef<HTMLElement>(null);
  const items = wedding.photos.architecture;

  useGsapScene(root, (mm, el) => {
    const track = el.querySelector<HTMLElement>('[data-track]')!;
    const frames = gsap.utils.toArray<HTMLElement>('[data-frame]', el);

    mm.add(MEDIA.desktop, () => {
      const distance = () => track.scrollWidth - window.innerWidth;
      const reel = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      revealOnScroll(el, el.querySelectorAll('[data-head] .split-word'), 'words', 'top 70%');
      revealOnScroll(el, el.querySelectorAll('[data-head-sub]'), 'fade', 'top 60%');

      frames.forEach((frame) => {
        const img = frame.querySelector('img');
        const meta = frame.parentElement!.querySelectorAll('[data-meta]');
        gsap.fromTo(
          frame,
          { clipPath: 'inset(14% 22% 14% 22%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: frame, containerAnimation: reel, start: 'left 95%', end: 'center 55%', scrub: true },
          },
        );
        gsap.fromTo(
          img,
          { xPercent: -7, scale: 1.28 },
          {
            xPercent: 7,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: { trigger: frame, containerAnimation: reel, start: 'left right', end: 'right left', scrub: true },
          },
        );
        gsap.fromTo(
          meta,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.1,
            duration: 1.1,
            scrollTrigger: { trigger: frame, containerAnimation: reel, start: 'left 60%', toggleActions: 'play none none reverse' },
          },
        );
      });

      gsap.fromTo(
        '[data-progress]',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${distance()}`, scrub: true } },
      );
    });

    mm.add(MEDIA.mobile, () => {
      revealOnScroll(el, el.querySelectorAll('[data-head] .split-word'), 'words', 'top 75%');
      revealOnScroll(el, el.querySelectorAll('[data-head-sub]'), 'fade', 'top 65%');
      frames.forEach((frame) => {
        const img = frame.querySelector('img');
        gsap.fromTo(
          frame,
          { clipPath: 'inset(10% 8% 10% 8%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: frame, start: 'top 95%', end: 'top 35%', scrub: true } },
        );
        gsap.fromTo(img, { yPercent: -6, scale: 1.18 }, { yPercent: 6, scale: 1.08, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } });
        revealOnScroll(frame, frame.parentElement!.querySelectorAll('[data-meta]'), 'fade', 'top 70%');
      });
    });
  });

  return (
    <section ref={root} id="architecture" className="relative overflow-hidden bg-teak text-kasavu dk:h-[100svh]" aria-label="Temple architecture">
      <div
        data-track
        className="flex flex-col gap-24 px-6 py-28 will-change-transform dk:h-full dk:w-max dk:flex-row dk:items-center dk:gap-[9vw] dk:px-[8vw] dk:py-0"
      >
        {/* Opening panel */}
        <div className="max-w-xl dk:w-[34vw] dk:max-w-none">
          <p data-head-sub className="eyebrow mb-6 text-brass">Chapter II · The Temple</p>
          <SplitText as="h2" data-head text="Teak, laterite|& temple brass" className="display text-[clamp(2.6rem,5.4vw,5.6rem)] text-ivory" />
          <p data-head-sub className="mt-8 max-w-sm text-[0.98rem] font-light leading-relaxed text-kasavu/70">
            Sloping tiled roofs, carved granite pillars and lamps that have never gone dark — the setting our families chose for this day.
          </p>
        </div>

        {items.map((item, i) => (
          <figure key={item.img.name} className="relative flex flex-col gap-6 dk:flex-row dk:items-end dk:gap-10">
            <div data-frame className="relative aspect-[4/5] w-full overflow-hidden dk:h-[74svh] dk:w-auto">
              <Picture photo={item.img} alt={item.title} sizes="(min-width: 900px) 45vw, 100vw" className="photo-cover will-change-transform" />
            </div>
            <figcaption className="dk:w-[17vw] dk:pb-4">
              <span data-meta className="display block text-5xl italic text-brass/70">0{i + 1}</span>
              <h3 data-meta className="display mt-3 text-3xl text-ivory dk:text-[2.4rem]">{item.title}</h3>
              <p data-meta className="mt-4 text-[0.92rem] font-light leading-relaxed text-kasavu/65">{item.caption}</p>
            </figcaption>
          </figure>
        ))}

        <div className="max-w-md pb-8 dk:w-[30vw] dk:pb-0">
          <p className="display text-[clamp(2rem,3.6vw,3.6rem)] italic leading-tight text-brass-soft">
            “Every carving
            <br />
            holds a prayer.”
          </p>
        </div>
      </div>

      <div className="absolute bottom-10 left-[8vw] right-[8vw] hidden h-px bg-kasavu/15 dk:block" aria-hidden="true">
        <div data-progress className="h-full origin-left bg-brass" />
      </div>
    </section>
  );
}
